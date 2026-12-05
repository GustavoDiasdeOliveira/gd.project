"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { BarChart3, Database, Workflow, Zap, ArrowRight, Flame } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"

export function Services() {
  const { t } = useLanguage()
  const servicesData = t("services.items")
  const services = [
    { ...servicesData[0], icon: BarChart3, tools: ["Pesquisa de Mercado", "Pricing", "Comparação de preços", "KPIs", "Índice de Competitividade"], badge: "Foco principal" },
    { ...servicesData[1], icon: Zap, tools: ["n8n", "Agentes de IA", "WhatsApp", "APIs", "Webhooks"], badge: t("services.most_requested") },
    { ...servicesData[2], icon: Database, tools: ["Conferência de produtos", "Auditoria", "Padronização", "Saneamento", "Qualidade de dados"], badge: "" },
    { ...servicesData[3], icon: Workflow, tools: ["APIs REST", "PostgreSQL", "Supabase", "Google Sheets", "Integrações"], badge: "" },
  ]
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.15 }
    )

    const elements = ref.current?.querySelectorAll(".fade-in")
    elements?.forEach((el: Element) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="servicos" ref={ref} className="relative py-16 sm:py-20 md:py-24 lg:py-32">
      {/* Background Orb */}
      <div className="orb orb-primary w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16 fade-in">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-balance">
            {t("services.title_part1")}{" "}
            <span className="bg-primary bg-clip-text text-transparent">
              {t("services.title_highlight")}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-4">
            {t("services.subtitle")}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service: any, index: number) => (
            <div
              key={index}
              className="fade-in gradient-border group p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Badge */}
              {service.badge && (
                <div className="absolute -top-3 right-4 sm:right-6 flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-primary text-white text-[10px] sm:text-xs font-semibold">
                  <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  {service.badge}
                </div>
              )}

              {/* Icon */}
              <div className="inline-flex p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4 text-balance">{service.title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed text-pretty">
                {service.description}
              </p>

              {/* Tools */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                {service.tools.map((tool: string, i: number) => (
                  <span
                    key={i}
                    className="px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-full bg-muted text-muted-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <Button
                asChild
                variant="ghost"
                className="gap-2 text-primary hover:text-primary hover:bg-primary/10 p-0 text-sm sm:text-base"
              >
                <a
                  href={`https://wa.me/5513991895950?text=${encodeURIComponent(t("whatsapp.message"))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {service.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
