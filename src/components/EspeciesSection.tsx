export default function SpeciesSection() {
  const species = [
    {
      image: '/especies/Tityus_serrulatus.png',
      title: 'Tityus serrulatus',
      subtitle: 'Escorpião-amarelo',
    },
    {
      image: '/especies/Tityus_bahiensis.png',
      title: 'Tityus bahiensis',
      subtitle: 'Escorpião-marrom',
    },
    {
      image: '/especies/Tityus_stigmurus.png',
      title: 'Tityus stigmurus',
      subtitle: 'Escorpião-do-Nordeste',
    },
    {
      image: '/especies/Bothriurus_bonariensis.png',
      title: 'Bothriurus Bonariensis',
      subtitle: 'Escorpião-preto',
    },
  ];

  return (
    <section className="bg-[#260202] flex flex-col items-center justify-center text-center px-6 py-16">
      <h2
        className="text-3xl md:text-6xl text-[#ff3333] mb-10 font-bold"
        style={{
          fontFamily: '"Bricolage Grotesque", sans-serif',
        }}
      >
        As espécies comuns
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {species.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl p-6 md:p-8 text-white flex flex-col items-center justify-center text-center transition-transform duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(145deg, #5e0a0a, #260202)',
              border: '1px solid #f87171',
              minHeight: '420px',
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-44 md:h-56 object-contain mb-6"
            />
            <div>
              <h3 className="text-xl md:text-2xl mb-1 font-bold">
                {item.title}
              </h3>
              <p className="text-sm md:text-base opacity-90">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
