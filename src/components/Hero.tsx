/**
 * @fileoverview Above-the-fold Hero section with staggered entrance animations,
 * high-priority LCP image, primary booking CTA, and live Massinga weather readout.
 */

import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { GUEST_HOUSE_INFO, HERO_IMAGE } from '../data/guestHouseData';
import type { WeatherSnapshot } from '../types';
import { OptimizedImage } from './OptimizedImage';

interface HeroProps {
  weather: WeatherSnapshot | null;
}

export function Hero({ weather }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#FBF7F0] to-[#F2E9DA] py-12 dark:from-[#0F1A1E] dark:to-[#15242A] sm:py-16 lg:py-20"
    >
      {/* Subtle radial coastal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[620px] rounded-full bg-[#0F6F78]/10 blur-3xl dark:bg-[#2A9AA4]/10"
      />

      <div className="relative mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          {/* Signature crimson-gold road bar */}
          <div
            aria-hidden="true"
            className="mb-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#B02A30] to-[#C9922F]"
          />

          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#A3262C] dark:text-[#F2999C]">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Massinga, Moçambique · Bombas Chilongua</span>
          </p>

          <h1 className="font-display text-[clamp(2.2rem,4.3vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-[#1F2A30] dark:text-[#EEE7DA]">
            {GUEST_HOUSE_INFO.tagline}
          </h1>

          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#1F2A30]/80 dark:text-[#EEE7DA]/80 sm:text-lg">
            Quartos confortáveis a partir de{' '}
            <strong className="font-semibold text-[#1F2A30] tabular-nums dark:text-white">
              3.500 MT
            </strong>{' '}
            por noite, com pequeno-almoço incluído, Wi-Fi grátis, ar condicionado e
            parqueamento seguro.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#reservas"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#B02A30] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#8A1F25] active:translate-y-px"
            >
              <span>Reservar agora</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#quartos"
              className="inline-flex min-h-[46px] shrink-0 items-center whitespace-nowrap rounded-full border border-[#0F6F78] px-6 py-3 text-sm font-semibold text-[#0F6F78] transition-colors duration-150 hover:bg-[#0F6F78] hover:text-white dark:border-[#2A9AA4] dark:text-[#9FDCE2] dark:hover:bg-[#2A9AA4] dark:hover:text-[#0F1A1E]"
            >
              Ver quartos
            </a>
          </div>

          {/* Live Weather inline readout (unboxed metadata typography) */}
          {weather && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              className="mt-7 flex flex-wrap items-center gap-2 text-sm text-[#1F2A30]/75 dark:text-[#EEE7DA]/75"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                {weather.icon}
              </span>
              <span>
                Massinga agora:{' '}
                <strong className="font-semibold text-[#1F2A30] tabular-nums dark:text-[#EEE7DA]">
                  {weather.temperature}°C
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="capitalize">{weather.description.toLowerCase()}</span>
              <span aria-hidden="true">·</span>
              <a
                href="#localizacao"
                className="font-semibold text-[#0F6F78] underline underline-offset-4 hover:text-[#0B4A52] dark:text-[#9FDCE2]"
              >
                Ver previsão
              </a>
            </motion.div>
          )}
        </motion.div>

        {/* Right Column: Priority LCP Hero Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative">
            {/* Soft architectural offset frame */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-[#E1F0F1] dark:bg-[#15333A]"
            />
            <OptimizedImage
              image={HERO_IMAGE}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-2xl shadow-xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
