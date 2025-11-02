'use client'

import { motion } from 'framer-motion'

export default function EvidenteSection() {
  return (
    <section className="bg-[#260202] text-white flex flex-col md:flex-row items-center justify-center px-6 md:px-24 py-20 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 max-w-6xl w-full">
        {/* ÍCONE */}
        <motion.div
          className="flex-shrink-0 flex justify-center md:justify-start"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <img
            src="/olho.png"
            alt="Ícone olho"
            className="w-28 sm:w-36 md:w-56 lg:w-64 drop-shadow-[0_0_20px_#ff3333]"
          />
        </motion.div>

        {/* TEXTO */}
        <motion.div
          className="max-w-xl text-center md:text-left mt-8 md:mt-0"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <h2
            className="text-[40px] sm:text-[52px] md:text-[88px] text-[#d62828] mb-4 leading-none font-bold"
            style={{
              fontFamily: '"Bricolage Grotesque", sans-serif',
              fontWeight: 700,
              fontVariationSettings: '"opsz" 36',
            }}
          >
            É evidente
          </h2>

          <p
            className="text-base sm:text-lg md:text-xl leading-relaxed text-white/90"
            style={{
              fontFamily: '"Questrial", sans-serif',
            }}
          >
            Que o controle de escorpiões nas cidades ainda é limitado. Nossa proposta
            utiliza Inteligência Artificial para detectar, mapear e alertar sobre a
            presença de escorpiões em áreas urbanas, tornando a resposta mais rápida,
            precisa e eficaz.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
