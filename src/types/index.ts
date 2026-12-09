/**
 * @fileoverview Core TypeScript interfaces for Massinga Guest House.
 */

export type RoomType = 'Quarto Casal' | 'Quarto King' | 'Quarto Duplo';

export type GalleryCategory = 'todos' | 'quartos' | 'espacos';

export type PoiCategory = 'todos' | 'praias' | 'locais' | 'dicas';

export type CurrencyCode = 'MZN' | 'ZAR' | 'USD' | 'EUR';

export interface OptimizedImageSource {
  /** Optimized desktop WebP path (1000px) */
  webp: string;
  /** Optimized compact WebP path (640px) for cards and mobile screens */
  webpSmall: string;
  /** Fallback JPEG path */
  fallback: string;
  /** Descriptive alt text for accessibility and SEO */
  alt: string;
  /** Intrinsic width to prevent Cumulative Layout Shift (CLS) */
  width: number;
  /** Intrinsic height to prevent Cumulative Layout Shift (CLS) */
  height: number;
}

export interface Room {
  id: string;
  name: RoomType;
  priceMzn: number;
  summary: string;
  features: string[];
  image: OptimizedImageSource;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'todos'>;
  image: OptimizedImageSource;
}

export interface LocalPointOfInterest {
  id: string;
  name: string;
  category: Exclude<PoiCategory, 'todos' | 'dicas'>;
  distanceLabel: string;
  driveTimeLabel: string;
  summary: string;
  bestTime: string;
  highlights: string[];
  mapsQuery: string;
}

export interface TravelTip {
  id: string;
  title: string;
  description: string;
}

export interface ExchangeRatesSnapshot {
  base: 'MZN';
  rates: Record<CurrencyCode, number>;
  isLive: boolean;
  updatedLabel: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  dateLabel?: string;
}

export interface WeatherForecastDay {
  date: string;
  dayName: string;
  icon: string;
  description: string;
  maxTemp: number;
  minTemp: number;
  rainProbability: number | null;
}

export interface WeatherSnapshot {
  locationLabel: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  icon: string;
  description: string;
  updatedAt: string;
  tip: string;
  daily: WeatherForecastDay[];
}

export interface NavLinkItem {
  href: string;
  label: string;
}
