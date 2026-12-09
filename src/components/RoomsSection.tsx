/**
 * @fileoverview Rooms & Pricing section with direct booking selection.
 * Clicking "Reservar" pre-fills the room type in the booking form and scrolls smoothly.
 */

import { motion } from 'motion/react';
import { Check, ExternalLink, Store } from 'lucide-react';
import { GUEST_HOUSE_INFO, ROOMS } from '../data/guestHouseData';
import type { RoomType } from '../types';
import { OptimizedImage } from './OptimizedImage';

interface RoomsSectionProps {
  onSelectRoom: (room: RoomType) => void;
}

export function RoomsSection({ onSelectRoom }: RoomsSectionProps) {
  return (
    <section
      id="quartos"
      className="bg-[#F2E9DA]/75 py-16 dark:bg-[#15242A] sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="text-xs font-semibold tracking-wider text-[#A3262C] dark:text-[#F2999C]">
            Acomodação
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1F2A30] dark:text-[#EEE7DA] sm:text-4xl">
            Escolha o seu quarto
          </h2>
          <p className="mt-3 text-base text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
            Três opções pensadas para diferentes necessidades — todas com pequeno-almoço
            incluído e conforto garantido.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ROOMS.map((room, index) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#1F2A30]/10 bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1 dark:border-[#EEE7DA]/12 dark:bg-[#182830]"
            >
              <OptimizedImage
                image={room.image}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="aspect-[4/3] w-full"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
                  {room.name}
                </h3>

                <div className="mt-2 flex items-baseline gap-2">
                  <strong className="font-display text-2xl font-bold text-[#A3262C] tabular-nums dark:text-[#F2999C]">
                    {room.priceMzn.toLocaleString('pt-PT')} MT
                  </strong>
                  <span className="text-sm text-[#1F2A30]/65 dark:text-[#EEE7DA]/65">
                    por noite
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
                  {room.summary}
                </p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-[#1F2A30]/8 pt-4 text-sm text-[#1F2A30]/85 dark:border-[#EEE7DA]/10 dark:text-[#EEE7DA]/85">
                  {room.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#0F6F78] dark:text-[#2A9AA4]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectRoom(room.name)}
                  className="mt-6 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-full border border-[#0F6F78] px-5 py-2.5 text-sm font-semibold text-[#0F6F78] transition-colors duration-150 hover:bg-[#0F6F78] hover:text-white dark:border-[#2A9AA4] dark:text-[#9FDCE2] dark:hover:bg-[#2A9AA4] dark:hover:text-[#0F1A1E]"
                >
                  Reservar {room.name}
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 border-t border-[#1F2A30]/10 pt-5 text-sm text-[#1F2A30]/80 dark:border-[#EEE7DA]/10 dark:text-[#EEE7DA]/80">
          <p>
            Preços em Meticais (MT), por quarto e por noite, com pequeno-almoço
            incluído. Aceitamos Cash, M-Pesa, e-Mola, mKesh, POS BCI e Transferência.
          </p>
        </div>

        {/* Commercial Store & Office Rental Portal Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#1F2A30]/12 bg-white p-6 shadow-xs dark:border-[#EEE7DA]/12 dark:bg-[#182830] sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E1F0F1] text-[#0F6F78] dark:bg-[#15333A] dark:text-[#9FDCE2]">
              <Store className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#1F2A30] dark:text-[#EEE7DA]">
                Aluguer de lojas e escritórios em Massinga
              </h3>
              <p className="mt-1 text-sm text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
                Procura espaço comercial ou escritório no nosso edifício? Consulte as
                lojas disponíveis e condições de arrendamento.
              </p>
            </div>
          </div>

          <a
            href={GUEST_HOUSE_INFO.shopRentalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#0F6F78] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4A52] dark:bg-[#2A9AA4] dark:text-[#0F1A1E] dark:hover:bg-[#9FDCE2]"
          >
            <span>Ver lojas para alugar</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
