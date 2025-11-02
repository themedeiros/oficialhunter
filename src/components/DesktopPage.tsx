import ScorpionScene from "@/components/ScorpionScene";
import Header from "@/components/Header";
import ProblemSection from "@/components/ProblemSection";
import EspecieSection from "@/components/EspeciesSection";
import DataSection from "@/components/DataSection";
import EvidenteSection from "@/components/EvidenteSection";
import ProcessoSection from "@/components/ProcessoSection";
import AccuracySection from "@/components/AccuracySection";
import ComunidadeSection from "@/components/ComunidadeSection";

export default function DesktopPage() {
  return (
    <main className="relative min-h-screen overflow-hidden text-white scroll-smooth">
      <Header />

      <section id="inicio">
        <ScorpionScene />
      </section>

      <section id="problema">
        <ProblemSection />
      </section>

      <section id="especies">
        <EspecieSection />
      </section>

      <section id="dados">
        <DataSection />
      </section>

      <section id="evidente">
        <EvidenteSection />
      </section>

      <section id="processo">
        <ProcessoSection />
      </section>

      <section id="acuracia">
        <AccuracySection />
      </section>

      <section id="comunidade">
        <ComunidadeSection />
      </section>
    </main>
  );
}
