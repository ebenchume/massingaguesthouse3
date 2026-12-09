/**
 * @fileoverview Location, OpenStreetMap embed, live 5-day Open-Meteo weather widget,
 * and client-side Geolocation route calculator.
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { GUEST_HOUSE_INFO } from '../data/guestHouseData';
import {
  calculateDistanceKm,
  fetchWeatherForecast,
  formatEstimatedDriveTime,
} from '../services/weatherService';
import type { WeatherSnapshot } from '../types';

interface LocationWeatherSectionProps {
  massingaWeather: WeatherSnapshot | null;
  weatherError: boolean;
}

interface GeoResult {
  distanceText: string;
  driveTimeText: string;
  directionsUrl: string;
}

export function LocationWeatherSection({
  massingaWeather,
  weatherError,
}: LocationWeatherSectionProps) {
  const [activeWeatherTab, setActiveWeatherTab] = useState<'gh' | 'me'>('gh');
  const [myWeather, setMyWeather] = useState<WeatherSnapshot | null>(null);
  const [geoStatus, setGeoStatus] = useState<string>('');
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoResult, setGeoResult] = useState<GeoResult | null>(null);

  const displayedWeather =
    activeWeatherTab === 'me' && myWeather ? myWeather : massingaWeather;

  const { lat, lon } = GUEST_HOUSE_INFO.coordinates;
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;

  const handleLocateMe = () => {
    if (!('geolocation' in navigator)) {
      setGeoStatus('O seu navegador não suporta geolocalização.');
      return;
    }

    setGeoLoading(true);
    setGeoStatus('A obter a sua localização… aceite o pedido de permissão no navegador.');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const userCoords = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        };

        const km = calculateDistanceKm(userCoords, { lat, lon });
        const distanceText =
          km < 1
            ? 'menos de 1 km'
            : `${km.toFixed(km < 10 ? 1 : 0).replace('.', ',')} km`;
        const driveTimeText = formatEstimatedDriveTime(km);
        const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userCoords.lat},${userCoords.lon}&destination=${lat},${lon}&travelmode=driving`;

        setGeoResult({ distanceText, driveTimeText, directionsUrl });
        setGeoStatus('');
        setGeoLoading(false);

        try {
          const userWx = await fetchWeatherForecast(
            userCoords.lat,
            userCoords.lon,
            'no seu local',
          );
          setMyWeather(userWx);
          setActiveWeatherTab('me');
        } catch {
          // Weather for user location is optional; route card remains ready
        }
      },
      (err) => {
        setGeoLoading(false);
        const errorMessages: Record<number, string> = {
          1: 'Permissão negada. Active a localização nas definições do navegador e tente de novo.',
          2: 'Não foi possível determinar a sua posição. Verifique o GPS ou a rede.',
          3: 'Demorou demasiado a obter a localização. Tente novamente.',
        };
        setGeoStatus(
          errorMessages[err.code] ?? 'Não foi possível obter a localização.',
        );
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 },
    );
  };

  return (
    <section id="localizacao" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        {/* Top Row: Info & Contact Card */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-wider text-[#A3262C] dark:text-[#F2999C]">
              Localização
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1F2A30] dark:text-[#EEE7DA] sm:text-4xl">
              Fácil de encontrar, junto à estrada
            </h2>
            <p className="mt-3 max-w-[46ch] text-base text-[#1F2A30]/80 dark:text-[#EEE7DA]/80">
              Estamos em Massinga, mesmo perto das bombas Chilongua — um ponto de
              referência conhecido para quem viaja pela região.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B02A30] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8A1F25]"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleLocateMe}
                disabled={geoLoading}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#0F6F78] px-5 py-2.5 text-sm font-semibold text-[#0F6F78] transition-colors hover:bg-[#0F6F78] hover:text-white disabled:opacity-60 dark:border-[#2A9AA4] dark:text-[#9FDCE2] dark:hover:bg-[#2A9AA4] dark:hover:text-[#0F1A1E]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>
                  {geoLoading ? 'A localizar…' : 'Como chegar da minha localização'}
                </span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#1F2A30]/12 bg-white p-6 shadow-sm dark:border-[#EEE7DA]/12 dark:bg-[#182830] lg:col-span-6"
          >
            <h3 className="font-display text-lg font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
              Como chegar
            </h3>
            <div className="mt-4 divide-y divide-[#1F2A30]/10 text-sm dark:divide-[#EEE7DA]/10">
              <div className="flex items-start gap-3 py-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6F78] dark:text-[#2A9AA4]" aria-hidden="true" />
                <span>{GUEST_HOUSE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3 py-3">
                <Phone className="h-4 w-4 shrink-0 text-[#0F6F78] dark:text-[#2A9AA4]" aria-hidden="true" />
                <a
                  href={`tel:+${GUEST_HOUSE_INFO.phoneRaw}`}
                  className="font-semibold text-[#0F6F78] hover:underline dark:text-[#9FDCE2]"
                >
                  {GUEST_HOUSE_INFO.phoneDisplay} (telefone / WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-3 py-3">
                <Mail className="h-4 w-4 shrink-0 text-[#0F6F78] dark:text-[#2A9AA4]" aria-hidden="true" />
                <a
                  href={`mailto:${GUEST_HOUSE_INFO.email}`}
                  className="font-semibold text-[#0F6F78] hover:underline dark:text-[#9FDCE2]"
                >
                  {GUEST_HOUSE_INFO.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Middle Row: OpenStreetMap + Weather Forecast */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* OpenStreetMap Embed */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#1F2A30]/12 bg-[#F2E9DA] shadow-sm dark:border-[#EEE7DA]/12 dark:bg-[#15242A] lg:col-span-6">
            <iframe
              title="Mapa da localização do Massinga Guest House"
              loading="lazy"
              referrerPolicy="no-referrer"
              src="https://www.openstreetmap.org/export/embed.html?bbox=35.3609%2C-23.3252%2C35.3909%2C-23.3052&layer=mapnik&marker=-23.31517477522406%2C35.3759420188124"
              className="min-h-[340px] w-full flex-1 border-0"
            />
            <div className="flex items-center justify-between border-t border-[#1F2A30]/10 bg-white px-4 py-2.5 text-xs text-[#1F2A30]/75 dark:border-[#EEE7DA]/10 dark:bg-[#182830] dark:text-[#EEE7DA]/75">
              <span>Mapa © OpenStreetMap</span>
              <a
                href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F6F78] hover:underline dark:text-[#9FDCE2]"
              >
                Ver mapa maior
              </a>
            </div>
          </div>

          {/* 5-Day Weather Widget */}
          <div
            aria-live="polite"
            className="flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-br from-[#0B4A52] to-[#0F2E36] p-6 text-[#F3F7F7] shadow-sm lg:col-span-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-semibold">
                  {displayedWeather
                    ? `Tempo ${displayedWeather.locationLabel}`
                    : 'Tempo em Massinga'}
                </h3>
                <p className="text-xs text-white/75">
                  {weatherError
                    ? 'Sem ligação à internet'
                    : displayedWeather
                      ? `Atualizado às ${displayedWeather.updatedAt} (hora local)`
                      : 'A carregar previsão…'}
                </p>
              </div>

              <div
                role="group"
                aria-label="Escolher local da previsão"
                className="inline-flex rounded-full bg-white/12 p-1"
              >
                <button
                  type="button"
                  onClick={() => setActiveWeatherTab('gh')}
                  aria-pressed={activeWeatherTab === 'gh'}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                    activeWeatherTab === 'gh'
                      ? 'bg-white text-[#0B4A52]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  Massinga
                </button>
                <button
                  type="button"
                  disabled={!myWeather}
                  onClick={() => setActiveWeatherTab('me')}
                  aria-pressed={activeWeatherTab === 'me'}
                  title={
                    !myWeather ? 'Active a sua localização primeiro' : undefined
                  }
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                    activeWeatherTab === 'me'
                      ? 'bg-white text-[#0B4A52]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  Meu local
                </button>
              </div>
            </div>

            {weatherError ? (
              <p className="rounded-xl bg-white/10 p-4 text-sm text-white/85">
                Não foi possível carregar a previsão neste momento. Verifique a sua
                ligação e tente novamente.
              </p>
            ) : displayedWeather ? (
              <>
                <div className="flex items-center gap-4">
                  <span className="text-5xl leading-none" aria-hidden="true">
                    {displayedWeather.icon}
                  </span>
                  <div>
                    <div className="font-display text-4xl font-semibold tabular-nums">
                      {displayedWeather.temperature}°C
                    </div>
                    <div className="mt-0.5 text-sm text-white/85">
                      {displayedWeather.description}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl bg-white/10 p-3 text-xs">
                    <span className="block text-white/75">Sensação</span>
                    <strong className="mt-1 block text-base font-semibold tabular-nums">
                      {displayedWeather.apparentTemperature}°C
                    </strong>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-xs">
                    <span className="block text-white/75">Humidade</span>
                    <strong className="mt-1 block text-base font-semibold tabular-nums">
                      {displayedWeather.humidity}%
                    </strong>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-xs">
                    <span className="block text-white/75">Vento</span>
                    <strong className="mt-1 block text-base font-semibold tabular-nums">
                      {displayedWeather.windSpeed} km/h
                    </strong>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {displayedWeather.daily.map((day) => (
                    <div
                      key={day.date}
                      className="rounded-xl bg-white/8 px-1.5 py-2.5 text-center text-xs"
                    >
                      <div className="font-medium capitalize">{day.dayName}</div>
                      <div className="my-1.5 text-xl" aria-hidden="true">
                        {day.icon}
                      </div>
                      <div className="font-bold tabular-nums">{day.maxTemp}°</div>
                      <div className="text-white/65 tabular-nums">
                        {day.minTemp}°
                      </div>
                      {day.rainProbability !== null && (
                        <div className="mt-1 text-[11px] text-[#9FDCE2] tabular-nums">
                          {day.rainProbability}%
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#C9922F]/35 bg-[#C9922F]/15 px-3.5 py-2.5 text-xs leading-relaxed text-[#F3F7F7]">
                  {displayedWeather.tip}
                </div>
              </>
            ) : (
              <div className="space-y-3 py-6 text-sm text-white/75">
                A obter condições meteorológicas atuais de Massinga…
              </div>
            )}
          </div>
        </div>

        {/* Geolocation Route Status & Result Card */}
        {(geoStatus || geoResult) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-2xl border border-[#1F2A30]/12 bg-white p-6 shadow-sm dark:border-[#EEE7DA]/12 dark:bg-[#182830]"
          >
            {geoStatus && (
              <p role="status" className="text-sm font-medium text-[#A3262C] dark:text-[#F2999C]">
                {geoStatus}
              </p>
            )}

            {geoResult && (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <span className="block text-xs text-[#1F2A30]/65 dark:text-[#EEE7DA]/65">
                      Distância em linha reta
                    </span>
                    <strong className="font-display text-xl font-semibold text-[#0F6F78] tabular-nums dark:text-[#9FDCE2]">
                      {geoResult.distanceText}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-xs text-[#1F2A30]/65 dark:text-[#EEE7DA]/65">
                      Tempo estimado de carro
                    </span>
                    <strong className="font-display text-xl font-semibold text-[#0F6F78] tabular-nums dark:text-[#9FDCE2]">
                      {geoResult.driveTimeText}
                    </strong>
                  </div>
                </div>

                <a
                  href={geoResult.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B02A30] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8A1F25]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Abrir percurso no Google Maps</span>
                </a>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
