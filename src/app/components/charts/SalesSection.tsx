'use client'

import { useState } from 'react'
import ChartCard from '../ChartCard'
import SalesBarChart, { type SalesDataPoint } from './SalesBarChart'

type Semestre = '1' | '2'
type Regiao = 'nacional' | 'norte' | 'sudeste' | 'sul'

const ALL_DATA: Record<Semestre, Record<Regiao, SalesDataPoint[]>> = {
  '1': {
    nacional: [
      { mes: 'Jan', vendas: 4200 },
      { mes: 'Fev', vendas: 6500 },
      { mes: 'Mar', vendas: 8100 },
      { mes: 'Abr', vendas: 5400 },
      { mes: 'Mai', vendas: 7300 },
      { mes: 'Jun', vendas: 9800 },
    ],
    norte: [
      { mes: 'Jan', vendas: 1100 },
      { mes: 'Fev', vendas: 1800 },
      { mes: 'Mar', vendas: 2200 },
      { mes: 'Abr', vendas: 1600 },
      { mes: 'Mai', vendas: 2100 },
      { mes: 'Jun', vendas: 2900 },
    ],
    sudeste: [
      { mes: 'Jan', vendas: 2400 },
      { mes: 'Fev', vendas: 3600 },
      { mes: 'Mar', vendas: 4500 },
      { mes: 'Abr', vendas: 3100 },
      { mes: 'Mai', vendas: 4000 },
      { mes: 'Jun', vendas: 5400 },
    ],
    sul: [
      { mes: 'Jan', vendas: 700 },
      { mes: 'Fev', vendas: 1100 },
      { mes: 'Mar', vendas: 1400 },
      { mes: 'Abr', vendas: 700 },
      { mes: 'Mai', vendas: 1200 },
      { mes: 'Jun', vendas: 1500 },
    ],
  },
  '2': {
    nacional: [
      { mes: 'Jul', vendas: 10200 },
      { mes: 'Ago', vendas: 9100 },
      { mes: 'Set', vendas: 8400 },
      { mes: 'Out', vendas: 11200 },
      { mes: 'Nov', vendas: 13500 },
      { mes: 'Dez', vendas: 15800 },
    ],
    norte: [
      { mes: 'Jul', vendas: 2800 },
      { mes: 'Ago', vendas: 2500 },
      { mes: 'Set', vendas: 2300 },
      { mes: 'Out', vendas: 3100 },
      { mes: 'Nov', vendas: 3700 },
      { mes: 'Dez', vendas: 4300 },
    ],
    sudeste: [
      { mes: 'Jul', vendas: 5700 },
      { mes: 'Ago', vendas: 5000 },
      { mes: 'Set', vendas: 4700 },
      { mes: 'Out', vendas: 6200 },
      { mes: 'Nov', vendas: 7400 },
      { mes: 'Dez', vendas: 8700 },
    ],
    sul: [
      { mes: 'Jul', vendas: 1700 },
      { mes: 'Ago', vendas: 1600 },
      { mes: 'Set', vendas: 1400 },
      { mes: 'Out', vendas: 1900 },
      { mes: 'Nov', vendas: 2400 },
      { mes: 'Dez', vendas: 2800 },
    ],
  },
}

const REGIAO_LABELS: Record<Regiao, string> = {
  nacional: 'Nacional',
  norte: 'Norte',
  sudeste: 'Sudeste',
  sul: 'Sul',
}

export default function SalesSection() {
  const [semestre, setSemestre] = useState<Semestre>('1')
  const [regiao, setRegiao] = useState<Regiao>('nacional')

  const data = ALL_DATA[semestre][regiao]
  const title = `Vendas Mensais — ${semestre === '1' ? '1º' : '2º'} Semestre`

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-800">{title}</h2>

        <div className="mb-6 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="sales-semestre" className="text-sm font-medium text-gray-700">
              Semestre
            </label>
            <select
              id="sales-semestre"
              value={semestre}
              onChange={(e) => setSemestre(e.target.value as Semestre)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="1">1º Semestre (Jan–Jun)</option>
              <option value="2">2º Semestre (Jul–Dez)</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sales-regiao" className="text-sm font-medium text-gray-700">
              Região
            </label>
            <select
              id="sales-regiao"
              value={regiao}
              onChange={(e) => setRegiao(e.target.value as Regiao)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="nacional">Nacional</option>
              <option value="norte">Norte</option>
              <option value="sudeste">Sudeste</option>
              <option value="sul">Sul</option>
            </select>
          </div>
        </div>

        <ChartCard title="">
          <SalesBarChart data={data} />
        </ChartCard>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm overflow-x-auto">
        <h3 className="mb-4 text-base font-semibold text-gray-800">Dados: {title}</h3>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="px-4 py-2 text-left font-semibold text-gray-700">Mês</th>
              <th className="px-4 py-2 text-right font-semibold text-gray-700">Vendas (un.)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="border-b border-gray-200 px-4 py-2 text-gray-800">{row.mes}</td>
                <td className="border-b border-gray-200 px-4 py-2 text-right font-medium text-gray-800">
                  {row.vendas.toLocaleString('pt-BR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
