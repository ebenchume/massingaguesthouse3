/**
 * @fileoverview Interactive Currency Calculator (MZN ↔ ZAR / USD / EUR)
 * tailored for travelers in Massinga, with quick room-rate presets and live rates.
 */

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight, RefreshCw } from 'lucide-react';
import { CURRENCY_META, ROOMS } from '../data/guestHouseData';
import type { CurrencyCode, ExchangeRatesSnapshot } from '../types';

const CURRENCY_ORDER: CurrencyCode[] = ['MZN', 'ZAR', 'USD', 'EUR'];

const FALLBACK_SNAPSHOT: ExchangeRatesSnapshot = {
  base: 'MZN',
  rates: {
    MZN: 1,
    ZAR: CURRENCY_META.ZAR.fallbackRateFromMzn,
    USD: CURRENCY_META.USD.fallbackRateFromMzn,
    EUR: CURRENCY_META.EUR.fallbackRateFromMzn,
  },
  isLive: false,
  updatedLabel: 'Taxas de referência',
};

function formatCurrencyValue(value: number, code: CurrencyCode): string {
  const decimals = code === 'MZN' ? 0 : 2;
  return new Intl.NumberFormat('pt-PT', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function CurrencyCalculatorSection() {
  const [amountInput, setAmountInput] = useState<string>('3500');
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('MZN');
  const [toCurrency, setToCurrency] = useState<CurrencyCode>('ZAR');
  const [ratesSnapshot, setRatesSnapshot] =
    useState<ExchangeRatesSnapshot>(FALLBACK_SNAPSHOT);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadLiveRates = async (signal?: AbortSignal) => {
    setIsRefreshing(true);
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/MZN', {
        signal,
      });
      if (!response.ok) throw new Error('Exchange API unavailable');
      const data = await response.json();
      if (
        data?.rates &&
        typeof data.rates.ZAR === 'number' &&
        typeof data.rates.USD === 'number' &&
        typeof data.rates.EUR === 'number'
      ) {
        setRatesSnapshot({
          base: 'MZN',
          rates: {
            MZN: 1,
            ZAR: data.rates.ZAR,
            USD: data.rates.USD,
            EUR: data.rates.EUR,
          },
          isLive: true,
          updatedLabel: 'Câmbio atualizado hoje',
        });
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setRatesSnapshot(FALLBACK_SNAPSHOT);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadLiveRates(controller.signal);
    return () => controller.abort();
  }, []);

  const numericAmount = useMemo(() => {
    const normalized = amountInput.replace(',', '.').trim();
    const parsed = Number.parseFloat(normalized);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  }, [amountInput]);

  // Convert input amount to base MZN, then to any target currency
  const amountInMzn = useMemo(() => {
    const fromRate = ratesSnapshot.rates[fromCurrency] || 1;
    return numericAmount / fromRate;
  }, [numericAmount, fromCurrency, ratesSnapshot.rates]);

  const convertedTargetAmount = useMemo(() => {
    const toRate = ratesSnapshot.rates[toCurrency] || 1;
    return amountInMzn * toRate;
  }, [amountInMzn, toCurrency, ratesSnapshot.rates]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <section id="cambio" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
        >
          {/* Left Intro & Room Quick Presets */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#A3262C] dark:text-[#F2999C]">
              Câmbio rápido
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1F2A30] dark:text-[#EEE7DA] sm:text-4xl">
              Calculadora de moeda
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
              Converta facilmente entre Meticais (MZN), Rands sul-africanos (ZAR),
              Dólares (USD) e Euros (EUR) para planear a sua estadia e despesas em
              Massinga.
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold text-[#1F2A30]/70 dark:text-[#EEE7DA]/70">
                Testar com tarifas dos nossos quartos:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ROOMS.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => {
                      setFromCurrency('MZN');
                      if (toCurrency === 'MZN') setToCurrency('ZAR');
                      setAmountInput(String(room.priceMzn));
                    }}
                    className="min-h-[38px] cursor-pointer rounded-xl border border-[#1F2A30]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1F2A30] tabular-nums transition-colors hover:border-[#0F6F78] hover:text-[#0F6F78] dark:border-[#EEE7DA]/15 dark:bg-[#182830] dark:text-[#EEE7DA] dark:hover:border-[#2A9AA4]"
                  >
                    {room.name} · {room.priceMzn.toLocaleString('pt-PT')} MT
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Interactive Converter Card */}
          <div className="rounded-2xl border border-[#1F2A30]/12 bg-white p-6 shadow-sm dark:border-[#EEE7DA]/12 dark:bg-[#182830] sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2A30]/10 pb-4 dark:border-[#EEE7DA]/10">
              <span className="text-xs font-medium text-[#1F2A30]/70 dark:text-[#EEE7DA]/70">
                {ratesSnapshot.updatedLabel}
                {ratesSnapshot.isLive ? ' · Valores indicativos de mercado' : ''}
              </span>
              <button
                type="button"
                onClick={() => loadLiveRates()}
                disabled={isRefreshing}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0F6F78] hover:underline disabled:opacity-50 dark:text-[#9FDCE2]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Atualizar taxa</span>
              </button>
            </div>

            {/* Amount + Currency Selectors */}
            <div className="mt-5 grid grid-cols-1 items-end gap-4 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <label
                  htmlFor="conv-amount"
                  className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
                >
                  Valor
                </label>
                <input
                  id="conv-amount"
                  type="number"
                  min={0}
                  step="any"
                  inputMode="decimal"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3.5 py-2.5 text-base font-semibold text-[#1F2A30] tabular-nums focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
                />
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="conv-from"
                  className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
                >
                  De
                </label>
                <select
                  id="conv-from"
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value as CurrencyCode)}
                  className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3 py-2.5 text-sm font-medium text-[#1F2A30] focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
                >
                  {CURRENCY_ORDER.map((code) => (
                    <option key={code} value={code}>
                      {code} ({CURRENCY_META[code].symbol})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-center sm:col-span-2">
                <button
                  type="button"
                  onClick={handleSwap}
                  aria-label="Trocar moedas"
                  className="inline-flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-[#1F2A30]/15 bg-[#FBF7F0] text-[#0F6F78] transition-colors hover:bg-[#0F6F78] hover:text-white dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#9FDCE2] dark:hover:bg-[#2A9AA4] dark:hover:text-[#0F1A1E]"
                >
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="conv-to"
                  className="mb-1.5 block text-xs font-semibold text-[#1F2A30] dark:text-[#EEE7DA]"
                >
                  Para
                </label>
                <select
                  id="conv-to"
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value as CurrencyCode)}
                  className="w-full rounded-xl border border-[#1F2A30]/15 bg-[#FBF7F0] px-3 py-2.5 text-sm font-medium text-[#1F2A30] focus:border-[#0F6F78] focus:outline-none dark:border-[#EEE7DA]/15 dark:bg-[#0F1A1E] dark:text-[#EEE7DA]"
                >
                  {CURRENCY_ORDER.map((code) => (
                    <option key={code} value={code}>
                      {code} ({CURRENCY_META[code].symbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Highlighted Conversion Result */}
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#0B4A52] to-[#0F2E36] p-5 text-white">
              <div className="text-xs text-white/75 tabular-nums">
                {formatCurrencyValue(numericAmount, fromCurrency)} {fromCurrency} equivale a
              </div>
              <div className="mt-1 font-display text-3xl font-bold tabular-nums sm:text-4xl">
                {formatCurrencyValue(convertedTargetAmount, toCurrency)}{' '}
                <span className="text-xl font-medium text-[#9FDCE2]">
                  {toCurrency}
                </span>
              </div>
            </div>

            {/* All 4 Currencies Quick Comparison */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CURRENCY_ORDER.map((code) => {
                const value = amountInMzn * ratesSnapshot.rates[code];
                const isTarget = code === toCurrency;
                return (
                  <div
                    key={code}
                    className={`rounded-xl border p-3 text-xs ${
                      isTarget
                        ? 'border-[#0F6F78]/40 bg-[#E1F0F1]/60 dark:border-[#2A9AA4]/40 dark:bg-[#15333A]'
                        : 'border-[#1F2A30]/10 bg-[#FBF7F0]/70 dark:border-[#EEE7DA]/10 dark:bg-[#0F1A1E]/60'
                    }`}
                  >
                    <div className="font-semibold text-[#1F2A30]/70 dark:text-[#EEE7DA]/70">
                      {code}
                    </div>
                    <div className="mt-1 font-display text-base font-bold text-[#1F2A30] tabular-nums dark:text-[#EEE7DA]">
                      {CURRENCY_META[code].symbol}{' '}
                      {formatCurrencyValue(value, code)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
