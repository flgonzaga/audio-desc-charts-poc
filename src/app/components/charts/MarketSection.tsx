'use client'

import { useState } from 'react'
import ChartCard from '../ChartCard'
import MarketPieChart, { type MarketDataPoint } from './MarketPieChart'

type Ano = '2023' | '2024' | '2025'
type Segmento = 'Todos' | 'B2B' | 'B2C'

const ALL_DATA: Record<Ano, Record<Segmento, MarketDataPoint[]>> = {
  '2023': {
    Todos: [
      { name: 'Empresa A', value: 35 },
      { name: 'Empresa B', value: 30 },
      { name: 'Empresa C', value: 22 },
      { name: 'Outros', value: 13 },
    ],
    B2B: [
      { name: 'Empresa A', value: 42 },
      { name: 'Empresa B', value: 28 },
      { name: 'Empresa C', value: 18 },
      { name: 'Outros', value: 12 },
    ],
    B2C: [
      { name: 'Empresa A', value: 29 },
      { name: 'Empresa B', value: 33 },
      { name: 'Empresa C', value: 25 },
      { name: 'Outros', value: 13 },
    ],
  },
  '2024': {
    Todos: [
      { name: 'Empresa A', value: 38 },
      { name: 'Empresa B', value: 27 },
      { name: 'Empresa C', value: 20 },
      { name: 'Outros', value: 15 },
    ],
    B2B: [
      { name: 'Empresa A', value: 45 },
      { name: 'Empresa B', value: 25 },
      { name: 'Empresa C', value: 17 },
      { name: 'Outros', value: 13 },
    ],
    B2C: [
      { name: 'Empresa A', value: 31 },
      { name: 'Empresa B', value: 29 },
      { name: 'Empresa C', value: 24 },
      { name: 'Outros', value: 16 },
    ],
  },
  '2025': {
    Todos: [
      { name: 'Empresa A', value: 41 },
      { name: 'Empresa B', value: 25 },
      { name: 'Empresa C', value: 22 },
      { name: 'Outros', value: 12 },
    ],
    B2B: [
      { name: 'Empresa A', value: 48 },
      { name: 'Empresa B', value: 23 },
      { name: 'Empresa C', value: 18 },
      { name: 'Outros', value: 11 },
    ],
    B2C: [
      { name: 'Empresa A', value: 34 },
      { name: 'Empresa B', value: 28 },
      { name: 'Empresa C', value: 26 },
      { name: 'Outros', value: 12 },
    ],
  },
}

export default function MarketSection() {
  const [ano, setAno] = useState<Ano>('2024')
  const [segmento, setSegmento] = useState<Segmento>('Todos')

  const data = ALL_DATA[ano][segmento]
  const segLabel = segmento === 'Todos' ? 'Todos os Segmentos' : segmento
  const title = `Participação de Mercado — ${ano} · ${segLabel}`

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-800">{title}</h2>

        <div className="mb-6 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="market-ano" className="text-sm font-medium text-gray-700">
              Ano
            </label>
            <select
              id="market-ano"
              value={ano}
              onChange={(e) => setAno(e.target.value as Ano)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="2023">2023</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="market-segmento" className="text-sm font-medium text-gray-700">
              Segmento
            </label>
            <select
              id="market-segmento"
              value={segmento}
              onChange={(e) => setSegmento(e.target.value as Segmento)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="Todos">Todos</option>
              <option value="B2B">B2B</option>
              <option value="B2C">B2C</option>
            </select>
          </div>
        </div>

        <ChartCard title="">
          <MarketPieChart data={data} />
        </ChartCard>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm overflow-x-auto">
        <h3 className="mb-4 text-base font-semibold text-gray-800">Dados: {title}</h3>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="px-4 py-2 text-left font-semibold text-gray-700">Empresa</th>
              <th className="px-4 py-2 text-right font-semibold text-gray-700">Participação (%)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="border-b border-gray-200 px-4 py-2 text-gray-800">{row.name}</td>
                <td className="border-b border-gray-200 px-4 py-2 text-right font-medium text-gray-800">
                  {row.value}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
