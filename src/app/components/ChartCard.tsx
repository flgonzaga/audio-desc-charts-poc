'use client'

interface ChartCardProps {
  title: string
  children: React.ReactNode
}

export default function ChartCard({ title, children }: ChartCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <div>{children}</div>
    </div>
  )
}
