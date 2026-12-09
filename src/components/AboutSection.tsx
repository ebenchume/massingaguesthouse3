/**
 * @fileoverview About section showcasing Massinga Guest House hospitality
 * and four core amenities with clean scroll-triggered reveal animations.
 */

import { motion } from 'motion/react';
import { Car, Flame, Wifi, Wind } from 'lucide-react';
import { ABOUT_IMAGE } from '../data/guestHouseData';
import { OptimizedImage } from './OptimizedImage';

const AMENITIES = [
  { icon: Wifi, label: 'Wi-Fi grátis' },
  { icon: Wind, label: 'Ar condicionado' },
  { icon: Flame, label: 'Água quente' },
  { icon: Car, label: 'Parqueamento seguro' },
];

export function AboutSection() {
  return (
    <section id="sobre" className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14">
        {/* Image Column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 lg:order-1 lg:col-span-6"
        >
          <OptimizedImage
            image={ABOUT_IMAGE}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="aspect-[4/3] w-full rounded-2xl shadow-lg"
          />
        </motion.div>

        {/* Copy & Amenities Column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 lg:col-span-6"
        >
          <p className="text-xs font-semibold tracking-wider text-[#A3262C] dark:text-[#F2999C]">
            Sobre nós
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1F2A30] dark:text-[#EEE7DA] sm:text-4xl">
            Conforto, segurança e um bom descanso
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1F2A30]/80 dark:text-[#EEE7DA]/80">
            O Massinga Guest House foi pensado para viajantes e visitantes que
            procuram um lugar tranquilo, limpo e seguro para descansar em Massinga.
            Ficamos junto às bombas Chilongua, num ponto fácil de encontrar, com
            receção atenciosa e pequeno-almoço incluído todas as manhãs.
          </p>

          {/* Clean 2x2 Amenity Grid */}
          <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#1F2A30]/12 pt-6 dark:border-[#EEE7DA]/12">
            {AMENITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 text-sm font-medium text-[#1F2A30] dark:text-[#EEE7DA]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E1F0F1] text-[#0F6F78] dark:bg-[#15333A] dark:text-[#2A9AA4]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
