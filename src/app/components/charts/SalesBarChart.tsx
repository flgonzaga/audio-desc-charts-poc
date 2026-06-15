'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export interface SalesDataPoint {
  mes: string
  vendas: number
}

export default function SalesBarChart({ data }: { data: SalesDataPoint[] }) {
  const maxVendas = Math.max(...data.map((d) => d.vendas))
  const minVendas = Math.min(...data.map((d) => d.vendas))
  const ariaLabel = `Gráfico de barras: Vendas por mês. Máximo: ${maxVendas.toLocaleString(
    'pt-BR',
  )} unidades. Mínimo: ${minVendas.toLocaleString('pt-BR')} unidades.`

  return (
    <div role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="mes" tick={{ fontSize: 13 }} />
          <YAxis tick={{ fontSize: 13 }} />
          <Tooltip formatter={(v) => [`${Number(v).toLocaleString('pt-BR')} un.`, 'Vendas']} />
          <Bar dataKey="vendas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
