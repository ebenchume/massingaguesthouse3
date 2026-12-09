/**
 * @fileoverview Interactive section featuring local points of interest in Massinga,
 * nearby beaches (Morrungulo, Pomene, Barra/Tofo), and practical travel tips for guests.
 */

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Compass,
  ExternalLink,
  MapPin,
  SunMedium,
  Umbrella,
} from 'lucide-react';
import { LOCAL_POIS, TRAVEL_TIPS } from '../data/guestHouseData';
import type { PoiCategory } from '../types';

const EXPLORE_TABS: { id: PoiCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'praias', label: 'Praias próximas' },
  { id: 'locais', label: 'Pontos locais' },
  { id: 'dicas', label: 'Dicas de viagem' },
];

export function ExploreMassingaSection() {
  const [activeTab, setActiveTab] = useState<PoiCategory>('todos');
  const [selectedPoiId, setSelectedPoiId] = useState<string>(LOCAL_POIS[0].id);

  const filteredPois = useMemo(() => {
    if (activeTab === 'dicas') return [];
    if (activeTab === 'todos') return LOCAL_POIS;
    return LOCAL_POIS.filter((poi) => poi.category === activeTab);
  }, [activeTab]);

  const activePoi = useMemo(() => {
    if (filteredPois.length === 0) return null;
    return (
      filteredPois.find((item) => item.id === selectedPoiId) ?? filteredPois[0]
    );
  }, [filteredPois, selectedPoiId]);

  const showTips = activeTab === 'todos' || activeTab === 'dicas';

  return (
    <section
      id="explorar"
      className="bg-[#F2E9DA]/75 py-16 dark:bg-[#15242A] sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        {/* Section Header + Category Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold tracking-wider text-[#A3262C] dark:text-[#F2999C]">
              Explorar a região
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1F2A30] dark:text-[#EEE7DA] sm:text-4xl">
              Praias, pontos locais e dicas em Massinga
            </h2>
            <p className="mt-3 text-base text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
              Descubra o que visitar a partir do Guest House — desde as águas claras de
              Morrungulo até aos serviços essenciais junto à EN1.
            </p>
          </motion.div>

          <div
            role="group"
            aria-label="Filtrar atrações e dicas"
            className="inline-flex flex-wrap self-start rounded-xl border border-[#1F2A30]/10 bg-white/80 p-1 dark:border-[#EEE7DA]/12 dark:bg-[#182830]"
          >
            {EXPLORE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#0F6F78] text-white shadow-xs dark:bg-[#2A9AA4] dark:text-[#0F1A1E]'
                      : 'text-[#1F2A30]/75 hover:text-[#1F2A30] dark:text-[#EEE7DA]/75 dark:hover:text-[#EEE7DA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive POI Master-Detail Grid */}
        {filteredPois.length > 0 && activePoi && (
          <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left List: Selectable Points of Interest */}
            <div className="space-y-2.5 lg:col-span-5">
              {filteredPois.map((poi) => {
                const isSelected = poi.id === activePoi.id;
                const Icon = poi.category === 'praias' ? Umbrella : MapPin;
                return (
                  <button
                    key={poi.id}
                    type="button"
                    onClick={() => setSelectedPoiId(poi.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-[#0F6F78] bg-white shadow-sm dark:border-[#2A9AA4] dark:bg-[#182830]'
                        : 'border-[#1F2A30]/10 bg-white/60 hover:bg-white dark:border-[#EEE7DA]/10 dark:bg-[#182830]/60 dark:hover:bg-[#182830]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        isSelected
                          ? 'bg-[#0F6F78] text-white dark:bg-[#2A9AA4] dark:text-[#0F1A1E]'
                          : 'bg-[#E1F0F1] text-[#0F6F78] dark:bg-[#15333A] dark:text-[#9FDCE2]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
                        {poi.name}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#1F2A30]/70 tabular-nums dark:text-[#EEE7DA]/70">
                        <span>{poi.distanceLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{poi.driveTimeLabel}</span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Panel: Selected Attraction Detail */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activePoi.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#1F2A30]/12 bg-white p-6 shadow-sm dark:border-[#EEE7DA]/12 dark:bg-[#182830] sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#0F6F78] dark:text-[#9FDCE2]">
                      <span>
                        {activePoi.category === 'praias'
                          ? 'Praia próxima'
                          : 'Ponto de interesse local'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{activePoi.distanceLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activePoi.driveTimeLabel}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
                      {activePoi.name}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#1F2A30]/80 dark:text-[#EEE7DA]/80">
                      {activePoi.summary}
                    </p>

                    <div className="mt-6 border-t border-[#1F2A30]/10 pt-5 dark:border-[#EEE7DA]/10">
                      <h4 className="text-xs font-semibold tracking-wider text-[#1F2A30]/70 dark:text-[#EEE7DA]/70">
                        Destaques para a visita
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#1F2A30]/85 dark:text-[#EEE7DA]/85">
                        {activePoi.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <Compass
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C9922F]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2A30]/10 pt-5 dark:border-[#EEE7DA]/10">
                    <div className="flex items-center gap-2 text-xs text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
                      <SunMedium
                        className="h-4 w-4 shrink-0 text-[#C9922F]"
                        aria-hidden="true"
                      />
                      <span>
                        Melhor altura: <strong>{activePoi.bestTime}</strong>
                      </span>
                    </div>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${activePoi.mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#B02A30] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#8A1F25]"
                    >
                      <span>Ver no Google Maps</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Practical Guest Travel Tips */}
        {showTips && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <h3 className="font-display text-xl font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
              Dicas turísticas e práticas para os hóspedes
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRAVEL_TIPS.map((tip, idx) => (
                <div
                  key={tip.id}
                  className="rounded-2xl border border-[#1F2A30]/10 bg-white p-5 shadow-xs dark:border-[#EEE7DA]/12 dark:bg-[#182830]"
                >
                  <div className="text-xs font-semibold text-[#A3262C] tabular-nums dark:text-[#F2999C]">
                    0{idx + 1}. Dica útil
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
                    {tip.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
