# Audio Description Charts PoC

Proof of concept para acessibilidade de gráficos interativos com suporte a teclado e leitores de tela.

## Funcionalidades

- ✅ 3 gráficos (vendas, temperatura, participação de mercado)
- ✅ Filtros dinâmicos para cada gráfico
- ✅ Tabelas de dados HTML semânticas
- ✅ Navegação completa por teclado (Tab)
- ✅ ARIA labels para leitores de tela
- ✅ Design responsivo com Tailwind CSS

## Tech Stack

- Next.js 16.2.9 (App Router)
- React 19.2.4
- Recharts (gráficos)
- TypeScript
- Tailwind CSS v4

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Acessibilidade

- **Teclado**: Use Tab/Shift+Tab para navegar, setas para explorar tabelas
- **Leitores de tela**: Tabelas de dados estruturadas + aria-labels nos gráficos
- **Contraste**: Validado para WCAG AA

## Estrutura

```
src/
├── app/
│   ├── api/audio-description/ (rota desativada, pode ser reativada)
│   ├── components/
│   │   ├── ChartCard.tsx
│   │   ├── useAudioDescription.ts
│   │   └── charts/
│   │       ├── SalesBarChart.tsx
│   │       ├── SalesSection.tsx
│   │       ├── TempLineChart.tsx
│   │       ├── TempSection.tsx
│   │       ├── MarketPieChart.tsx
│   │       └── MarketSection.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
└── ...
```
