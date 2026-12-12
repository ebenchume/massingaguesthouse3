/**
 * @fileoverview Prominent, modernized seasonal greeting notice wishing
 * guests a Merry Christmas and a Prosperous New Year 2027, featuring a live
 * Mozambique (CAT / UTC+2) countdown to 2027 and direct festive booking CTA.
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  isNewYearReached: boolean;
}

const TARGET_2027_MS = Date.parse('2027-01-01T00:00:00+02:00');
const DISMISS_STORAGE_KEY = 'mgh_festive_2027_dismissed';

function computeTimeTo2027(): TimeRemaining {
  const diff = TARGET_2027_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, isNewYearReached: true };
  }
  const totalMinutes = Math.floor(diff / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return { days, hours, minutes, isNewYearReached: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function FestiveNoticeBanner() {
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(DISMISS_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [countdown, setCountdown] = useState<TimeRemaining>(computeTimeTo2027);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeTimeTo2027());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      sessionStorage.setItem(DISMISS_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <AnimatePresence initial={false}>
      {isVisible && (
        <motion.section
          aria-label="Aviso de Feliz Natal e Próspero Ano Novo 2027"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden border-b border-[#C9922F]/35 bg-gradient-to-r from-[#0B252C] via-[#123A43] to-[#7B1B21] text-[#FBF7F0]"
        >
          {/* Subtle architectural golden radial highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/3 h-64 w-96 -translate-x-1/2 rounded-full bg-[#C9922F]/14 blur-3xl"
          />

          {/* Minimalist vector starlight ornament (non-blocking ambient accent) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -right-4 -bottom-6 h-36 w-36 text-[#F6D58E]/10 sm:right-8"
            fill="none"
          >
            <path
              d="M60 8L66.5 53.5L112 60L66.5 66.5L60 112L53.5 66.5L8 60L53.5 53.5L60 8Z"
              fill="currentColor"
            />
            <circle
              cx="60"
              cy="60"
              r="34"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          </svg>

          <div className="relative mx-auto max-w-[1160px] px-5 py-6 sm:px-6 lg:py-7">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              {/* Left Editorial Greeting */}
              <div className="min-w-0 flex-1 pr-8 lg:pr-0">
                <p className="text-xs font-semibold tracking-wider text-[#F6D58E]">
                  Época Festiva · Massinga Guest House
                </p>

                <h2 className="mt-1.5 font-display text-2xl leading-tight font-semibold text-white sm:text-[1.75rem]">
                  Feliz Natal e um Próspero Ano Novo{' '}
                  <span className="text-[#F6D58E] tabular-nums">2027</span>
                </h2>

                <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-[#FBF7F0]/88 sm:text-[15px]">
                  Que esta quadra festiva traga paz, saúde e alegria à sua família.
                  Recebemos a sua viagem pela estrada nacional com o conforto de
                  sempre em Massinga — reserve a sua estadia de fim de ano ou de
                  início de 2027 com tranquilidade.
                </p>
              </div>

              {/* Right Live Countdown & Action */}
              <div className="flex flex-col gap-4 border-t border-white/12 pt-4 sm:flex-row sm:items-center sm:justify-between lg:shrink-0 lg:border-t-0 lg:border-l lg:border-white/15 lg:pt-0 lg:pl-8">
                {!countdown.isNewYearReached ? (
                  <div
                    aria-label="Contagem decrescente para 2027"
                    className="flex items-center gap-4"
                  >
                    <div>
                      <span className="block font-display text-2xl leading-none font-bold text-[#F6D58E] tabular-nums">
                        {padTwo(countdown.days)}
                      </span>
                      <span className="mt-1 block text-[11px] font-medium text-[#FBF7F0]/75">
                        {countdown.days === 1 ? 'Dia' : 'Dias'}
                      </span>
                    </div>
                    <span aria-hidden="true" className="text-lg text-white/25">
                      /
                    </span>
                    <div>
                      <span className="block font-display text-2xl leading-none font-bold text-white tabular-nums">
                        {padTwo(countdown.hours)}
                      </span>
                      <span className="mt-1 block text-[11px] font-medium text-[#FBF7F0]/75">
                        Horas
                      </span>
                    </div>
                    <span aria-hidden="true" className="text-lg text-white/25">
                      /
                    </span>
                    <div>
                      <span className="block font-display text-2xl leading-none font-bold text-white tabular-nums">
                        {padTwo(countdown.minutes)}
                      </span>
                      <span className="mt-1 block text-[11px] font-medium text-[#FBF7F0]/75">
                        Min
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-sm font-semibold text-[#F6D58E]">
                    Bem-vindo a 2027 em Massinga
                  </div>
                )}

                <a
                  href="#reservas"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C9922F] px-5 py-2.5 text-sm font-semibold text-[#0F1A1E] shadow-sm transition-colors duration-150 hover:bg-[#F6D58E]"
                >
                  <span>Reservar estadia festiva</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Dismiss control */}
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Fechar aviso de Natal e Ano Novo 2027"
              className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#FBF7F0]/70 transition-colors duration-150 hover:bg-white/12 hover:text-white sm:top-5 sm:right-5"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
