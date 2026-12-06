"use client"

import { useEffect, useRef } from "react"
import { useLanguage } from "@/context/LanguageContext"

const technologies = [
  { name: "Excel", level: "Planilhas e análise", badge: "XL" },
  { name: "Google Sheets", level: "Uso profissional", icon: "./icons/icons8-google-sheets-48.png" },
  { name: "SQL", level: "Consultas e análise", badge: "SQL" },
  { name: "PostgreSQL", level: "Consultas e dados relacionais", badge: "PG" },
  { name: "Power BI", level: "Em desenvolvimento", icon: "./icons/power-bi.png" },
  { name: "Python", level: "Em desenvolvimento", icon: "./icons/icons8-python-48.png" },
  { name: "n8n", level: "Workflows em produção", icon: "./icons/n8n-color.png" },
  { name: "APIs REST", level: "Integrações e webhooks", badge: "API" },
  { name: "Supabase", level: "Integração e dados", badge: "SB" },
]

export function Technologies() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.15 },
    )
    const elements = ref.current?.querySelectorAll(".fade-in")
    elements?.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden py-16 sm:py-20 md:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="fade-in mb-10 text-center sm:mb-12 md:mb-16">
          <h2 className="text-balance text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">
            {t("technologies.title_part1")} <span className="bg-primary bg-clip-text text-transparent">{t("technologies.title_highlight")}</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground">Ferramentas de análise, dados e automação — com níveis descritos de forma transparente.</p>
        </div>

        <div className="fade-in grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {technologies.map((tech) => (
            <article key={tech.name} className="gradient-border flex min-h-36 flex-col items-center justify-center gap-3 rounded-xl p-4 text-center">
              <div className="flex size-10 items-center justify-center">
                {tech.icon ? <img src={tech.icon} alt="" className="size-9 object-contain" /> : <span aria-hidden="true" className="font-mono text-lg font-bold text-primary">{tech.badge}</span>}
              </div>
              <h3 className="text-sm font-semibold sm:text-base">{tech.name}</h3>
              <p className="text-xs text-muted-foreground">{tech.level}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
