"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const priceData = [
  { competitor: "Mercado A", price: 18.9 },
  { competitor: "Mercado B", price: 20.4 },
  { competitor: "Mercado C", price: 17.6 },
  { competitor: "Mercado D", price: 21.2 },
]

const competitivenessData = [
  { category: "Mercearia", index: 96 },
  { category: "Higiene", index: 103 },
  { category: "Limpeza", index: 91 },
  { category: "Bebidas", index: 108 },
]

const anomalyData = [
  { item: "Produto A", variation: 34 },
  { item: "Produto B", variation: -29 },
  { item: "Produto C", variation: 26 },
  { item: "Produto D", variation: -23 },
  { item: "Produto E", variation: 19 },
]

const priceConfig = { price: { label: "Preço (R$)", color: "var(--primary)" } } satisfies ChartConfig
const indexConfig = { index: { label: "Índice de Competitividade", color: "color-mix(in srgb, var(--primary) 72%, white)" } } satisfies ChartConfig
const anomalyConfig = { variation: { label: "Variação (%)", color: "color-mix(in srgb, var(--primary) 48%, white)" } } satisfies ChartConfig

const charts = [
  {
    title: "Preço por concorrente",
    config: priceConfig,
    data: priceData,
    xKey: "competitor",
    valueKey: "price",
    prefix: "R$ ",
    suffix: "",
  },
  {
    title: "Índice de Competitividade por categoria",
    config: indexConfig,
    data: competitivenessData,
    xKey: "category",
    valueKey: "index",
    prefix: "",
    suffix: " pts",
  },
  {
    title: "Top 5 anomalias detectadas",
    config: anomalyConfig,
    data: anomalyData,
    xKey: "item",
    valueKey: "variation",
    prefix: "",
    suffix: "%",
  },
]

export function MarketDashboard() {
  return (
    <section id="exemplo-dashboard" className="relative py-16 sm:py-20 md:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Demonstração ilustrativa</p>
          <h2 className="text-balance text-2xl font-bold sm:text-3xl md:text-4xl">Exemplo de dashboard</h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Visualização de preços, competitividade e anomalias para demonstrar como dados podem apoiar a análise.
          </p>
          <p className="mt-4 inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Dados de exemplo — valores fictícios, não representam resultados reais
          </p>
        </header>

        <div className="grid gap-5 lg:grid-cols-3">
          {charts.map((chart) => (
            <article key={chart.title} className="gradient-border rounded-xl p-4 sm:p-5">
              <h3 className="mb-4 min-h-12 text-base font-semibold leading-snug sm:text-lg">{chart.title}</h3>
              <ChartContainer config={chart.config} className="h-64 min-h-64 w-full">
                <BarChart data={chart.data} accessibilityLayer margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey={chart.xKey} tickLine={false} axisLine={false} tickMargin={8} interval={0} angle={-18} textAnchor="end" height={48} />
                  <YAxis tickLine={false} axisLine={false} width={42} />
                  <ChartTooltip content={<ChartTooltipContent formatter={(value) => `${chart.prefix}${value}${chart.suffix}`} />} />
                  <Bar dataKey={chart.valueKey} fill={`var(--color-${chart.valueKey})`} radius={5} />
                </BarChart>
              </ChartContainer>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-muted-foreground">Os dados acima são apenas ilustrativos e devem ser substituídos por dados validados antes de qualquer decisão.</p>
      </div>
    </section>
  )
}
