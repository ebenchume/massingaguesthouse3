/**
 * @fileoverview Weather (Open-Meteo) and Geolocation distance calculation utilities.
 */

import type { WeatherForecastDay, WeatherSnapshot } from '../types';

const WMO_CODES: Record<number, [string, string]> = {
  0: ['☀️', 'Céu limpo'],
  1: ['🌤️', 'Maioritariamente limpo'],
  2: ['⛅', 'Parcialmente nublado'],
  3: ['☁️', 'Nublado'],
  45: ['🌫️', 'Nevoeiro'],
  48: ['🌫️', 'Nevoeiro'],
  51: ['🌦️', 'Chuvisco fraco'],
  53: ['🌦️', 'Chuvisco'],
  55: ['🌦️', 'Chuvisco forte'],
  61: ['🌧️', 'Chuva fraca'],
  63: ['🌧️', 'Chuva'],
  65: ['🌧️', 'Chuva forte'],
  80: ['🌦️', 'Aguaceiros fracos'],
  81: ['🌦️', 'Aguaceiros'],
  82: ['⛈️', 'Aguaceiros fortes'],
  95: ['⛈️', 'Trovoada'],
  96: ['⛈️', 'Trovoada com granizo'],
  99: ['⛈️', 'Trovoada com granizo'],
};

function mapWmoCode(code: number): [string, string] {
  if (WMO_CODES[code]) return WMO_CODES[code];
  if (code >= 71 && code <= 77) return ['🌧️', 'Precipitação'];
  return ['🌡️', 'Variável'];
}

/**
 * Fetches current weather and 5-day forecast from Open-Meteo (free, no API key required).
 */
export async function fetchWeatherForecast(
  lat: number,
  lon: number,
  locationLabel: string,
  signal?: AbortSignal,
): Promise<WeatherSnapshot> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max' +
    '&timezone=auto&forecast_days=5&wind_speed_unit=kmh';

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Falha ao carregar previsão do tempo');
  }

  const data = await response.json();
  const current = data.current;
  const [icon, description] = mapWmoCode(current.weather_code);

  const parsedTime = new Date(current.time);
  const hh = String(parsedTime.getHours()).padStart(2, '0');
  const mm = String(parsedTime.getMinutes()).padStart(2, '0');

  const daily: WeatherForecastDay[] = (data.daily.time as string[]).map(
    (dateStr, index) => {
      const [dayIcon, dayDesc] = mapWmoCode(data.daily.weather_code[index]);
      const dayName =
        index === 0
          ? 'Hoje'
          : new Date(`${dateStr}T12:00:00`)
              .toLocaleDateString('pt-PT', { weekday: 'short' })
              .replace('.', '');

      return {
        date: dateStr,
        dayName,
        icon: dayIcon,
        description: dayDesc,
        maxTemp: Math.round(data.daily.temperature_2m_max[index]),
        minTemp: Math.round(data.daily.temperature_2m_min[index]),
        rainProbability: data.daily.precipitation_probability_max[index] ?? null,
      };
    },
  );

  const rainToday = data.daily.precipitation_probability_max[0] ?? 0;
  const uvToday = data.daily.uv_index_max[0] ?? 0;
  const maxToday = data.daily.temperature_2m_max[0] ?? 25;

  let tip = 'Bom tempo para viajar e descansar com tranquilidade em Massinga.';
  if (rainToday >= 60) {
    tip = 'Boa probabilidade de chuva hoje — conduza com cuidado pela estrada.';
  } else if (uvToday >= 8) {
    tip = 'Índice UV elevado hoje — proteja-se do sol durante a viagem.';
  } else if (maxToday >= 33) {
    tip = 'Dia quente — hidrate-se bem. Os nossos quartos têm ar condicionado.';
  }

  return {
    locationLabel,
    temperature: Math.round(current.temperature_2m),
    apparentTemperature: Math.round(current.apparent_temperature),
    humidity: Math.round(current.relative_humidity_2m),
    windSpeed: Math.round(current.wind_speed_10m),
    icon,
    description,
    updatedAt: `${hh}:${mm}`,
    tip,
    daily,
  };
}

/**
 * Calculates great-circle distance in kilometers between two coordinates (Haversine formula).
 */
export function calculateDistanceKm(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): number {
  const earthRadiusKm = 6371;
  const toRad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * toRad;
  const dLon = (b.lon - a.lon) * toRad;
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(a.lat * toRad) *
      Math.cos(b.lat * toRad) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(h));
}

/**
 * Formats estimated driving time based on an average highway speed of ~65 km/h
 * and road winding factor of 1.3x.
 */
export function formatEstimatedDriveTime(distanceKm: number): string {
  const minutes = (distanceKm * 1.3) / 65 * 60;
  if (minutes < 5) return 'menos de 5 min';
  if (minutes < 60) return `≈ ${Math.round(minutes / 5) * 5} min`;
  let hours = Math.floor(minutes / 60);
  let remMinutes = Math.round((minutes % 60) / 5) * 5;
  if (remMinutes === 60) {
    hours += 1;
    remMinutes = 0;
  }
  return `≈ ${hours} h${remMinutes > 0 ? ` ${remMinutes} min` : ''}`;
}
