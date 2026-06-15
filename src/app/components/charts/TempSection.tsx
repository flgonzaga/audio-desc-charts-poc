'use client'

import { useState } from 'react'
import ChartCard from '../ChartCard'
import TempLineChart, { type TempDataPoint } from './TempLineChart'

type Cidade = 'São Paulo' | 'Rio de Janeiro' | 'Brasília'
type Semana = 'Atual' | 'Anterior'

const ALL_DATA: Record<Cidade, Record<Semana, TempDataPoint[]>> = {
  'São Paulo': {
    Atual: [
      { dia: 'Seg', temp: 22 },
      { dia: 'Ter', temp: 25 },
      { dia: 'Qua', temp: 19 },
      { dia: 'Qui', temp: 30 },
      { dia: 'Sex', temp: 28 },
      { dia: 'Sáb', temp: 33 },
      { dia: 'Dom', temp: 27 },
    ],
    Anterior: [
      { dia: 'Seg', temp: 18 },
      { dia: 'Ter', temp: 21 },
      { dia: 'Qua', temp: 23 },
      { dia: 'Qui', temp: 20 },
      { dia: 'Sex', temp: 24 },
      { dia: 'Sáb', temp: 26 },
      { dia: 'Dom', temp: 22 },
    ],
  },
  'Rio de Janeiro': {
    Atual: [
      { dia: 'Seg', temp: 28 },
      { dia: 'Ter', temp: 31 },
      { dia: 'Qua', temp: 29 },
      { dia: 'Qui', temp: 35 },
      { dia: 'Sex', temp: 33 },
      { dia: 'Sáb', temp: 38 },
      { dia: 'Dom', temp: 34 },
    ],
    Anterior: [
      { dia: 'Seg', temp: 25 },
      { dia: 'Ter', temp: 27 },
      { dia: 'Qua', temp: 26 },
      { dia: 'Qui', temp: 30 },
      { dia: 'Sex', temp: 29 },
      { dia: 'Sáb', temp: 32 },
      { dia: 'Dom', temp: 28 },
    ],
  },
  Brasília: {
    Atual: [
      { dia: 'Seg', temp: 20 },
      { dia: 'Ter', temp: 22 },
      { dia: 'Qua', temp: 18 },
      { dia: 'Qui', temp: 25 },
      { dia: 'Sex', temp: 23 },
      { dia: 'Sáb', temp: 27 },
      { dia: 'Dom', temp: 21 },
    ],
    Anterior: [
      { dia: 'Seg', temp: 17 },
      { dia: 'Ter', temp: 19 },
      { dia: 'Qua', temp: 16 },
      { dia: 'Qui', temp: 22 },
      { dia: 'Sex', temp: 20 },
      { dia: 'Sáb', temp: 24 },
      { dia: 'Dom', temp: 18 },
    ],
  },
}

export default function TempSection() {
  const [cidade, setCidade] = useState<Cidade>('São Paulo')
  const [semana, setSemana] = useState<Semana>('Atual')

  const data = ALL_DATA[cidade][semana]
  const title = `Temperatura Média Diária — ${cidade}`

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-800">{title}</h2>

        <div className="mb-6 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="temp-cidade" className="text-sm font-medium text-gray-700">
              Cidade
            </label>
            <select
              id="temp-cidade"
              value={cidade}
              onChange={(e) => setCidade(e.target.value as Cidade)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="São Paulo">São Paulo</option>
              <option value="Rio de Janeiro">Rio de Janeiro</option>
              <option value="Brasília">Brasília</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="temp-semana" className="text-sm font-medium text-gray-700">
              Semana
            </label>
            <select
              id="temp-semana"
              value={semana}
              onChange={(e) => setSemana(e.target.value as Semana)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="Atual">Atual</option>
              <option value="Anterior">Anterior</option>
            </select>
          </div>
        </div>

        <ChartCard title="">
          <TempLineChart data={data} />
        </ChartCard>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm overflow-x-auto">
        <h3 className="mb-4 text-base font-semibold text-gray-800">Dados: {title}</h3>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="px-4 py-2 text-left font-semibold text-gray-700">Dia</th>
              <th className="px-4 py-2 text-right font-semibold text-gray-700">Temperatura (°C)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="border-b border-gray-200 px-4 py-2 text-gray-800">{row.dia}</td>
                <td className="border-b border-gray-200 px-4 py-2 text-right font-medium text-gray-800">
                  {row.temp}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
