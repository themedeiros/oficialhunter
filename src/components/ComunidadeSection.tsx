'use client'

import { motion } from 'framer-motion'
import { Users } from 'lucide-react'

export default function ComunidadeSection() {
  return (
    <section className="min-h-screen bg-[#260202] text-white flex flex-col items-center justify-between px-6 md:px-16 py-20">
      
      {/* CONTEÚDO PRINCIPAL */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-6xl">
        
        {/* TEXTO */}
        <motion.div
          className="w-full md:w-1/2 flex flex-col items-start text-left gap-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-10 h-10 text-white" />
          </div>

          {/* TÍTULO SEPARADO */}
          <h2 className="text-4xl md:text-[56px] font-bold leading-tight">
            <span className="block text-[#ff9e00]">Comunidade</span>
            <span className="block text-[#ff3333] mt-1">Scorpi Hunter</span>
          </h2>

          <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-md">
            Além da tecnologia, contamos com uma comunidade ativa no Telegram,
            onde usuários compartilham registros e ajudam a mapear novas
            ocorrências em tempo real. Escaneie o QR Code ao lado e faça parte
            da nossa rede de apoio.
          </p>
        </motion.div>

        {/* QRCODE */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center md:justify-end"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-[#2c0000] border border-[#ff3333]/30 rounded-3xl p-8 shadow-lg hover:shadow-[#ff3333]/30 transition flex flex-col items-center justify-center">
            <img
              src="/qrcode.png" // substitua pelo nome real do arquivo
              alt="QR Code da Comunidade"
              className="w-[220px] md:w-[280px]"
            />
            <p className="text-sm text-white/70 mt-4">Entre na Comunidade</p>
          </div>
        </motion.div>
      </div>

      {/* FOOTER */}
      <footer className="mt-24 border-t border-[#ff3333]/30 pt-8 w-full text-center text-sm text-white/70">
        <p>
          © {new Date().getFullYear()} Scorpi Hunter — Todos os direitos reservados.
        </p>
        <p className="mt-1">
          Desenvolvido por Matheus Medeiros
        </p>
      </footer>
    </section>
  )
}
