'use client'

import ScorpionScene from "@/components/ScorpionScene";
import Header from "@/components/Header";
import ProblemSection from "@/components/ProblemSection";
import EspecieSection from "@/components/EspeciesSection";
import DataSection from "@/components/DataSection";
import EvidenteSection from "@/components/EvidenteSection";
import ProcessoSection from "@/components/ProcessoSection";
import AccuracySection from "@/components/AccuracySection";
import ComunidadeSection from "@/components/ComunidadeSection";

export default function MobilePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden text-white bg-[#260202] scroll-smooth">
      <Header />

      {/* Cada seção com espaçamento reduzido e colunas empilhadas */}
      <section id="inicio" className="pt-16">
        <ScorpionScene />
      </section>

      <section id="problema" className="py-12 px-6">
        <ProblemSection />
      </section>

      <section id="especies" className="py-12 px-6">
        <EspecieSection />
      </section>

      <section id="dados" className="py-12 px-6">
        <DataSection />
      </section>

      <section id="evidente" className="py-12 px-6">
        <EvidenteSection />
      </section>

      <section id="processo" className="py-12 px-6">
        <ProcessoSection />
      </section>

      <section id="acuracia" className="py-12 px-6">
        <AccuracySection />
      </section>

      <section id="comunidade" className="py-12 px-6">
        <ComunidadeSection />
      </section>
    </main>
  );
}
