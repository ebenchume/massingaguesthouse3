/**
 * @fileoverview Video tour section showcasing the attached walkthrough video
 * of Massinga Guest House rooms, upper corridor, and courtyard parking.
 */

import { motion } from 'motion/react';

const VIDEO_SRC =
  '/assets/aistudio/WhatsApp_Video_2026-12-04_at_11.27.46_870bdcd4.mp4';
const VIDEO_POSTER = '/assets/aistudio/video-capa_cc967652.jpg';

export function VideoSection() {
  return (
    <section
      id="video"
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
            Vídeo
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#1F2A30] dark:text-[#EEE7DA] sm:text-4xl">
            Conheça o Massinga Guest House por dentro
          </h2>
          <p className="mt-3 text-base text-[#1F2A30]/75 dark:text-[#EEE7DA]/75">
            Faça um passeio pelo corredor, pela varanda e pelo interior dos nossos
            quartos antes de chegar.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-[#1F2A30]/12 bg-black shadow-lg dark:border-[#EEE7DA]/12"
        >
          <video
            controls
            playsInline
            preload="metadata"
            poster={VIDEO_POSTER}
            aria-label="Vídeo de apresentação do Massinga Guest House"
            className="block max-h-[75vh] w-full object-contain"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
            O seu navegador não suporta reprodução de vídeo.{' '}
            <a href={VIDEO_SRC} className="underline">
              Abrir o vídeo
            </a>
            .
          </video>
        </motion.div>
      </div>
    </section>
  );
}
