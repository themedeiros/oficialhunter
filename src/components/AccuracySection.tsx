'use client'

import { motion } from 'framer-motion'

export default function AccuracySection() {
  return (
    <section className="bg-[#260202] flex flex-col md:flex-row items-center justify-center px-6 md:px-16 py-20 text-white">
      {/* TEXTO */}
      <motion.div
        className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left gap-4 pr-0 md:pr-10"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2
          className="text-[56px] md:text-[80px] font-bold text-[#ff3333] leading-none"
          style={{
            fontFamily: '"Bricolage Grotesque", sans-serif',
            fontWeight: 700,
          }}
        >
          96,3%
        </h2>
        <span className="text-xl md:text-3xl font-semibold text-[#ff3333]">
          De acurácia
        </span>
        <p className="text-sm md:text-lg text-white/90 leading-relaxed max-w-md">
          Em nossos testes em condições de iluminação controlada, o modelo 
          alcançou alta precisão na detecção de escorpiões.
        </p>
      </motion.div>

      {/* LINHA VERTICAL */}
      <div className="hidden md:block w-[2px] bg-red-500 h-52 mx-6"></div>

      {/* IMAGEM */}
      <motion.div
        className="w-full md:w-1/2 flex justify-center md:justify-start mt-10 md:mt-0"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <img
          src="/escudo.png"
          alt="Escudo representando segurança"
          className="w-[220px] sm:w-[260px] md:w-[380px] object-contain"
        />
      </motion.div>
    </section>
  )
}
