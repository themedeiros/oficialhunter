export default function ProblemSection() {
  return (
    <section className="relative bg-[#260202] text-white flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20 overflow-hidden">
      {/* BLOCO DE TEXTO */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-start md:items-start text-center md:text-left max-w-xl">
        {/* TÍTULO DUPLO */}
        <div className="relative inline-block mb-6 md:mb-0">
          <h2
            className="absolute text-[72px] md:text-[120px] font-extrabold select-none leading-none hidden md:block"
            style={{
              top: "-55px",
              left: "8px",
              zIndex: 0,
              color: "rgba(158, 27, 27, 0.3)",
              fontFamily: '"Bricolage Grotesque", sans-serif',
              fontWeight: 700,
              fontVariationSettings: '"opsz" 36',
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
            }}
          >
            O problema
          </h2>

          {/* TEXTO PRINCIPAL */}
          <h2
            className="relative text-[48px] md:text-[120px] font-extrabold leading-none z-10 text-[#E02121]"
            style={{
              fontFamily: '"Bricolage Grotesque", sans-serif',
              fontWeight: 700,
              fontVariationSettings: '"opsz" 36',
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
            }}
          >
            O problema
          </h2>

          <div className="hidden md:block h-[6px] w-[500px] ml-25 mt-10 bg-[#E02121] rounded-full mt-3" />
        </div>

        {/* TEXTO DESCRITIVO */}
        <p
          className="text-base md:text-[20.5px] font-medium leading-relaxed text-white/90 mt-2 md:mt-8 md:ml-25"
          style={{
            fontFamily: '"Nunito", sans-serif',
          }}
        >
          A infestação de escorpiões tornou-se um grave problema de saúde pública,
          especialmente em centros urbanos no Brasil. Eles se adaptam facilmente
          ao ambiente construído, encontrando refúgio em frestas, entulhos e caixas
          de gordura.
        </p>
      </div>

      {/* IMAGEM */}
      <div className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0">
        <img
          src="/problem.png"
          alt="Escorpião em ambiente escuro"
          className="w-[85%] max-w-sm md:max-w-lg rounded-[30px] object-cover"
        />
      </div>
    </section>
  );
}
