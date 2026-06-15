'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export interface TempDataPoint {
  dia: string
  temp: number
}

export default function TempLineChart({ data }: { data: TempDataPoint[] }) {
  const maxTemp = Math.max(...data.map((d) => d.temp))
  const minTemp = Math.min(...data.map((d) => d.temp))
  const ariaLabel = `Gráfico de linhas: Temperatura por dia da semana. Máxima: ${maxTemp}°C. Mínima: ${minTemp}°C.`

  return (
    <div role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="dia" tick={{ fontSize: 13 }} />
          <YAxis tick={{ fontSize: 13 }} unit="°C" domain={[10, 42]} />
          <Tooltip formatter={(v) => [`${v}°C`, 'Temperatura']} />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#f97316"
            strokeWidth={2.5}
            dot={{ r: 5, fill: '#f97316' }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
