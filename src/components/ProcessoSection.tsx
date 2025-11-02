'use client'

import { motion } from 'framer-motion'
import { Camera, Sun, Brain, AlertTriangle } from 'lucide-react'

export default function ProcessoSection() {
  const steps = [
    {
      icon: <Camera className="w-6 h-6 text-white" />,
      title: 'Captura de Imagem',
      desc: 'A câmera detecta o ambiente em tempo real.',
    },
    {
      icon: <Sun className="w-6 h-6 text-white" />,
      title: 'Pré-processamento',
      desc: 'Ajuste automático de brilho e contraste.',
    },
    {
      icon: <Brain className="w-6 h-6 text-white" />,
      title: 'Detecção por IA (YOLOv5)',
      desc: 'A imagem é analisada e o escorpião é identificado em segundos.',
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-white" />,
      title: 'Alerta',
      desc: 'Um alerta visual e sonoro é emitido para o usuário com a localização do aracnídeo.',
    },
  ]

  return (
    <section className="min-h-screen bg-[#260202] text-white flex flex-col items-center justify-center px-6 md:px-16 py-20">
      
      {/* TÍTULO */}
      <motion.h2
        className="text-5xl md:text-[68px] text-[#ff3333] font-bold mb-16 text-center leading-tight"
        style={{
          fontFamily: '"Bricolage Grotesque", sans-serif',
          fontWeight: 700,
          fontVariationSettings: '"opsz" 36',
        }}
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        O processo em ação
      </motion.h2>

      {/* CONTEÚDO */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 max-w-6xl w-full">
        
        {/* ETAPAS */}
        <motion.div
          className="w-full md:w-1/2 flex flex-col items-start text-left gap-10"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#d62828] flex items-center justify-center">
                {step.icon}
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-base md:text-lg text-white/90 leading-snug">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* IMAGEM */}
        <motion.div
          className="w-full ml-40 md:w-1/2 flex justify-center md:justify-start"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img
            src="/celular.png"
            alt="Celular mostrando escorpião"
            className="w-[280px] md:w-[380px] rounded-2xl"
          />
        </motion.div>
      </div>
    </section>
  )
}
