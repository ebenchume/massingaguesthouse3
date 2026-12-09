/**
 * @fileoverview Filterable photo gallery with all real Massinga Guest House rooms
 * and spaces, smooth category filtering, and keyboard-navigable animated Lightbox.
 */

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/guestHouseData';
import type { GalleryCategory } from '../types';
import { OptimizedImage } from './OptimizedImage';

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'quartos', label: 'Quartos' },
  { id: 'espacos', label: 'Espaços' },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('todos');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'todos') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, visibleItems.length]);

  const currentItem =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  return (
    <section id="galeria" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A3262C] dark:text-[#F2999C]">
              Galeria
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1F2A30] dark:text-[#EEE7DA] sm:text-4xl">
              Um pouco do nosso espaço
            </h2>
            <p className="mt-2 text-sm text-[#1F2A30]/70 dark:text-[#EEE7DA]/70">
              Fotos reais dos quartos, receção, varandas e parqueamento do Massinga
              Guest House.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar fotos por categoria"
            className="inline-flex self-start rounded-xl border border-[#1F2A30]/10 bg-[#F2E9DA] p-1 dark:border-[#EEE7DA]/12 dark:bg-[#15242A]"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setSelectedIndex(null);
                  }}
                  aria-pressed={isActive}
                  className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-white text-[#1F2A30] shadow-sm dark:bg-[#182830] dark:text-[#EEE7DA]'
                      : 'text-[#1F2A30]/70 hover:text-[#1F2A30] dark:text-[#EEE7DA]/70 dark:hover:text-[#EEE7DA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Photo Grid */}
        <motion.div
          layout
          className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl bg-[#0F2E36] text-left focus-visible:outline-offset-2"
              >
                <OptimizedImage
                  image={item.image}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                />

                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="font-display text-base font-semibold">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs text-white/80">
                    {item.subtitle}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && selectedIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#0F1A1E] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Fechar imagem"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative flex aspect-[4/3] max-h-[75vh] w-full items-center justify-center bg-black">
                <OptimizedImage
                  image={currentItem.image}
                  priority
                  fit="contain"
                  sizes="90vw"
                  className="h-full w-full bg-black"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4 text-white">
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {currentItem.title}
                  </h3>
                  <p className="text-xs text-white/70">{currentItem.subtitle}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="mr-1 text-xs text-white/60 tabular-nums">
                    {selectedIndex + 1} / {visibleItems.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visibleItems.length) %
                          visibleItems.length,
                      )
                    }
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Próxima foto"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visibleItems.length)
                    }
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
