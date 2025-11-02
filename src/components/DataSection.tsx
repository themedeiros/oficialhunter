'use client'

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, LabelList } from 'recharts'

export default function DataSection() {
  const data = [
    { year: '2021', casos: 170 },
    { year: '2022', casos: 185 },
    { year: '2023', casos: 200 },
  ]

  return (
    <section className="h-screen bg-[#260202] text-white flex flex-col md:flex-row items-center justify-center px-10 md:px-20 gap-10 md:gap-20">
      {/* Texto à esquerda */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-md">
        <h2 className="text-[120px] font-extrabold text-[#d62828] leading-none">+160</h2>
        <p className="mt-6 text-lg font-semibold text-white/90">
          Espécies existentes no país, mas essas 4 são as que realmente preocupam autoridades de saúde e aparecem nas campanhas de vigilância urbana.
        </p>
      </div>

      {/* Gráfico à direita */}
      <div className="w-full md:w-1/2 h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
            barCategoryGap="1%"  // 🔥 Mais coladas ainda
            barGap={0}
          >
            <XAxis dataKey="year" stroke="#fff" tick={{ fill: '#fff', fontSize: 14 }} />
            <YAxis stroke="#fff" tick={{ fill: '#fff', fontSize: 14 }} />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.1)' }}
              contentStyle={{ backgroundColor: '#260202', border: 'none', color: '#fff' }}
            />
            <Legend
              content={() => (
                <span className="block text-center mt-4 text-white font-medium">
                  Número de casos (milhares)
                </span>
              )}
            />
            <Bar dataKey="casos" fill="#d62828" radius={[10, 10, 0, 0]} barSize={130}>
              <LabelList dataKey="casos" position="insideTop" fill="#fff" fontWeight="bold" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
