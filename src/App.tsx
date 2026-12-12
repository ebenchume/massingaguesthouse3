/**
 * @fileoverview Root application component for Massinga Guest House.
 * Orchestrates responsive navigation, animated side drawer menu, theme state,
 * lazy-loaded below-the-fold sections for fast initial render, and weather data.
 */

import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { GUEST_HOUSE_INFO } from './data/guestHouseData';
import { fetchWeatherForecast } from './services/weatherService';
import type { RoomType, WeatherSnapshot } from './types';
import { usePWAInstall } from './hooks/usePWAInstall';
import { Header } from './components/Header';
import { SideMenu } from './components/SideMenu';
import { FestiveNoticeBanner } from './components/FestiveNoticeBanner';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { RoomsSection } from './components/RoomsSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  PWAInstallFloatingBanner,
  PWAInstallModal,
} from './components/PWAInstallModal';

// Lazy-load secondary below-the-fold sections to keep initial load fast
const CurrencyCalculatorSection = lazy(() =>
  import('./components/CurrencyCalculatorSection').then((m) => ({
    default: m.CurrencyCalculatorSection,
  })),
);
const ExploreMassingaSection = lazy(() =>
  import('./components/ExploreMassingaSection').then((m) => ({
    default: m.ExploreMassingaSection,
  })),
);
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((m) => ({
    default: m.GallerySection,
  })),
);
const VideoSection = lazy(() =>
  import('./components/VideoSection').then((m) => ({
    default: m.VideoSection,
  })),
);
const LocationWeatherSection = lazy(() =>
  import('./components/LocationWeatherSection').then((m) => ({
    default: m.LocationWeatherSection,
  })),
);
const BookingSection = lazy(() =>
  import('./components/BookingSection').then((m) => ({
    default: m.BookingSection,
  })),
);
const ReviewsSection = lazy(() =>
  import('./components/ReviewsSection').then((m) => ({
    default: m.ReviewsSection,
  })),
);
const NewsletterSection = lazy(() =>
  import('./components/NewsletterSection').then((m) => ({
    default: m.NewsletterSection,
  })),
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer })),
);

export default function App() {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<RoomType>('Quarto Casal');
  const [massingaWeather, setMassingaWeather] = useState<WeatherSnapshot | null>(
    null,
  );
  const [weatherError, setWeatherError] = useState(false);
  const {
    canPromptNatively,
    isInstalled,
    isIOS,
    isAndroid,
    triggerNativeInstall,
  } = usePWAInstall();

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('mgh_theme');
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('mgh_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const controller = new AbortController();
    const { lat, lon } = GUEST_HOUSE_INFO.coordinates;

    fetchWeatherForecast(lat, lon, 'em Massinga', controller.signal)
      .then((snapshot) => {
        setMassingaWeather(snapshot);
        setWeatherError(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setWeatherError(true);
      });

    return () => controller.abort();
  }, []);

  const handleSelectRoom = useCallback((room: RoomType) => {
    setSelectedRoom(room);
    const target = document.getElementById('reservas');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleInstallAppClick = useCallback(async () => {
    if (canPromptNatively) {
      const accepted = await triggerNativeInstall();
      if (accepted) return;
    }
    setIsInstallModalOpen(true);
  }, [canPromptNatively, triggerNativeInstall]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF7F0] text-[#1F2A30] transition-colors duration-200 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]">
        <Header
          isSideMenuOpen={isSideMenuOpen}
          onOpenSideMenu={() => setIsSideMenuOpen(true)}
        />

        <SideMenu
          isOpen={isSideMenuOpen}
          onClose={() => setIsSideMenuOpen(false)}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          isAppInstalled={isInstalled}
          onInstallApp={handleInstallAppClick}
        />

        <main>
          <FestiveNoticeBanner />
          <Hero weather={massingaWeather} />
          <AboutSection />
          <RoomsSection onSelectRoom={handleSelectRoom} />

          <Suspense
            fallback={
              <div className="mx-auto max-w-[1160px] px-5 py-16 text-center text-sm opacity-60">
                A carregar secções…
              </div>
            }
          >
            <CurrencyCalculatorSection />
            <ExploreMassingaSection />
            <GallerySection />
            <VideoSection />
            <LocationWeatherSection
              massingaWeather={massingaWeather}
              weatherError={weatherError}
            />
            <BookingSection
              selectedRoom={selectedRoom}
              onChangeRoom={setSelectedRoom}
            />
            <ReviewsSection />
            <NewsletterSection />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer
            isAppInstalled={isInstalled}
            onInstallApp={handleInstallAppClick}
          />
        </Suspense>

        <PWAInstallFloatingBanner
          onOpenModal={() => setIsInstallModalOpen(true)}
        />

        <PWAInstallModal
          isOpen={isInstallModalOpen}
          onClose={() => setIsInstallModalOpen(false)}
          canPromptNatively={canPromptNatively}
          isIOS={isIOS}
          isAndroid={isAndroid}
          onNativeInstall={triggerNativeInstall}
        />

        <OfflineIndicator />
      </div>
    </MotionConfig>
  );
}
