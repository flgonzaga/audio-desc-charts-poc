import SalesSection from './components/charts/SalesSection'
import TempSection from './components/charts/TempSection'
import MarketSection from './components/charts/MarketSection'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">
            Gráficos Acessíveis
          </h1>
          <p className="mt-2 text-gray-500">
            PoC de acessibilidade: navegue pelos gráficos usando{' '}
            <strong>Tab e setas</strong> do teclado, ou use um leitor de tela para explorar as tabelas de dados.
          </p>
        </header>

        <div className="flex flex-col gap-8">
          <SalesSection />
          <TempSection />
          <MarketSection />
        </div>
      </div>
    </main>
  )
}
