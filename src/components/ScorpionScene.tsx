"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import SilkBackground from "./SilkBackground";
import TrueText from "./TrueText";
import { Crosshair } from "lucide-react";

interface Scorpion {
  id: number;
  x: number;
  y: number;
}

export default function ScorpionScene() {
  const [scorpions, setScorpions] = useState<Scorpion[]>([]);
  const [target, setTarget] = useState<Scorpion | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detecta client-side e mobile
  useEffect(() => {
    setMounted(true);
    const checkWidth = () => setIsMobile(window.innerWidth <= 1024);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  // Inicializa escorpiões
  useEffect(() => {
    if (!mounted) return;
    const initial = Array.from({ length: isMobile ? 2 : 3 }).map((_, i) => ({
      id: i,
      x: Math.random() * (isMobile ? 80 : 70) + 10,
      y: Math.random() * (isMobile ? 60 : 25) + (Math.random() > 0.5 ? 5 : 70),
    }));
    setScorpions(initial);
    setTarget(initial[0] || null);
  }, [mounted, isMobile]);

  // Movimento contínuo
  useEffect(() => {
    if (!mounted) return;
    const interval = setInterval(() => {
      setScorpions((prev) =>
        prev.map((s) => ({
          ...s,
          x: (s.x + Math.random() * (isMobile ? 15 : 20) - (isMobile ? 7.5 : 10) + 100) % 100,
          y: (s.y + Math.random() * (isMobile ? 15 : 20) - (isMobile ? 7.5 : 10) + 100) % 100,
        }))
      );
    }, isMobile ? 5000 : 4000);
    return () => clearInterval(interval);
  }, [mounted, isMobile]);

  if (!mounted) return null; // evita SSR

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background seguro */}
      {isMobile ? (
        <div className="fixed top-0 left-0 w-screen h-screen bg-red-500 -z-10" />
      ) : (
        <SilkBackground mobile={false} />
      )}

      {/* Conteúdo principal */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full h-full px-4 md:px-16">
        <TrueText />
        <p className={`${isMobile ? "text-lg" : "text-3xl"} opacity-80 mt-4`}>
          IA na mira dos escorpiões
        </p>

        {/* Escorpiões flutuantes */}
        {scorpions.map((s) => (
          <motion.div
            key={s.id}
            className="absolute select-none z-10"
            animate={{ x: `${s.x}vw`, y: `${s.y}vh`, rotate: Math.random() * 360 }}
            transition={{
              duration: isMobile ? 7 : 6,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            <Image
              src="/scorpion.png"
              alt="Scorpion"
              width={isMobile ? 50 : 80}
              height={isMobile ? 50 : 80}
              className="opacity-90 drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]"
            />
          </motion.div>
        ))}

        {/* Mira animada */}
        {target && (
          <motion.div
            className="absolute text-white z-20"
            animate={{ x: `${target.x}vw`, y: `${target.y}vh` }}
            transition={{ duration: isMobile ? 4 : 3, ease: "easeInOut", repeat: Infinity }}
          >
            <Crosshair
              className={`${isMobile ? "w-8 h-8" : "w-12 h-12"} text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]`}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
