'use client'

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

export interface MarketDataPoint {
  name: string
  value: number
}

const COLORS = ['#3b82f6', '#10b981', '#f97316', '#8b5cf6']

export default function MarketPieChart({ data }: { data: MarketDataPoint[] }) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const topCompany = [...data].sort((a, b) => b.value - a.value)[0]
  const ariaLabel = `Gráfico de pizza: Participação de mercado. ${topCompany.name} lidera com ${topCompany.value}%. Total: 100%.`

  return (
    <div role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={95}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => [`${v}%`, 'Participação']} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
