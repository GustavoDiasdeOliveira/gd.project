"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ExternalLink, Github, ArrowRight, Eye } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"

type ProjectCategory = "n8n-ai" | "web-design" | "market-intelligence"
type ProjectGradient = "primary" | "secondary" | "brand"

type Project = {
  slug: string
  title: string
  type: string
  category: ProjectCategory
  secondaryCategory?: ProjectCategory
  description: string
  tags: string[]
  liveUrl?: string
  githubUrl?: string
  gradient: ProjectGradient
  stage?: "Em desenvolvimento" | "Em produção" | "Em breve"
  image?: string
  featured: boolean
}

const projectGradients: Record<ProjectGradient, string> = {
  primary: "from-primary to-secondary",
  secondary: "from-secondary to-primary",
  brand: "from-primary/80 to-primary",
}

const projectDetails: Record<string, { problem: string; contribution: string }> = {
  "inteligencia-de-mercado-em-breve": {
    problem: "Garantir consistência nas pesquisas de preço em campo para que análises de concorrência e pricing usem dados comparáveis.",
    contribution: "Auditei Varredura, Master, Pesquisa PP e Encarte; na Pesquisa PP, usei margem de 30%, calculadora PP e evidências com print, planilha e data/hora. Fiz pareamento de SKU e EAN, saneamento de bases e detecção de anomalias. Também desenvolvi o ZBOT, chatbot interno em n8n que guiava os pesquisadores.",
  },
  "orca-plus": {
    problem: "Organizar informações de finanças pessoais em uma aplicação com dados relacionais.",
    contribution: "Desenvolvi o Orça+ com React e Supabase, incluindo a interface e o banco de dados relacional.",
  },
  "painel-automacoes-mar-brasil": {
    problem: "Acompanhar execuções de workflows n8n em produção e identificar falhas operacionais.",
    contribution: "Desenvolvi um painel web em Next.js e Firebase para monitoramento das execuções, rastreabilidade e alertas automáticos de erro.",
  },
  "projeto2-chatbot-fabi": {
    problem: "Apoiar o atendimento comercial, a qualificação de leads e a gestão de reservas do Rancho da Praia.",
    contribution: "Configurei um agente de IA no WhatsApp com n8n e integrações com Evolution API, RD Station, Calendly, Google Calendar, Supabase e Redis.",
  },
  "projeto4-automacao-nutricao-thiago": {
    problem: "Organizar o cadastro de alunos e a entrega de um plano alimentar de sete dias.",
    contribution: "Criei um agente com n8n que registra dados em Google Sheets, gera o plano e o salva em Google Docs para envio por Gmail, com OpenAI/Gemini.",
  },
  "clinica-vita-saude": {
    problem: "Responder dúvidas de pacientes e apoiar o agendamento pela experiência web da Clínica Vita Saúde.",
    contribution: "Implementei o agente Sofia em um chat widget, com n8n, Supabase e Google Calendar API.",
  },
}

export function Projects({ projects }: { projects: Project[] }) {
  const { t } = useLanguage()
  const assetPath = process.env.NODE_ENV === "production" ? "/gd.project" : ""
  const categories = [
    { value: "all", label: t("projects.all") },
    { value: "n8n-ai", label: t("projects.automation") },
    { value: "web-design", label: t("projects.web") },
    { value: "market-intelligence", label: t("projects.market_intelligence") },
  ]
  const [activeCategory, setActiveCategory] = useState("all")
  const [visibleCount, setVisibleCount] = useState(4)
  const ref = useRef<HTMLDivElement>(null)

  const filteredProjects = projects.filter(
    (project) => activeCategory === "all" || project.category === activeCategory || project.secondaryCategory === activeCategory
  )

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
  }, [visibleCount, activeCategory])

  return (
    <section id="projetos" ref={ref} className="relative py-16 sm:py-20 md:py-24 lg:py-32">
      {/* Background Orb */}
      <div className="orb orb-secondary w-[400px] h-[400px] -bottom-40 -right-40 opacity-15" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16 fade-in">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-balance">
            {t("projects.title_part1")}{" "}
            <span className="bg-primary bg-clip-text text-transparent">
              {t("projects.title_highlight")}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-4 mb-8">
            {t("projects.subtitle")}
          </p>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 fade-in">
            <ToggleGroup
              type="single"
              value={activeCategory}
              onValueChange={(value) => {
                if (value) {
                  setActiveCategory(value)
                  setVisibleCount(value === "all" ? 4 : projects.filter((project) => project.category === value || project.secondaryCategory === value).length)
                }
              }}
              variant="outline"
              className="mx-auto flex-wrap justify-center gap-2"
              aria-label={t("projects.filter_aria")}
            >
              {categories.map((category) => (
                <ToggleGroupItem
                  key={category.value}
                  value={category.value}
                  aria-label={category.label}
                  className="h-auto flex-none rounded-full px-4"
                >
                  {category.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 min-h-[400px]">
          {filteredProjects.slice(0, visibleCount).map((project, index) => {
            const isUpcoming = project.stage === "Em desenvolvimento" || project.stage === "Em breve"

            return (
            <div
              key={project.slug}
              className={`fade-in gradient-border group rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${isUpcoming ? 'opacity-80 hover:opacity-100' : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Project Thumbnail */}
              <div
                className={`relative h-40 sm:h-48 md:h-56 bg-gradient-to-br ${projectGradients[project.gradient]} p-4 sm:p-6 flex items-center justify-center`}
              >
                {/* Badge */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full glass text-[10px] sm:text-xs font-semibold">
                  {project.type}
                </div>
                {/* Status Badge */}
                {isUpcoming && (
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border-dashed border border-white/50 bg-black/30 text-white text-[10px] sm:text-xs font-semibold">
                    Em breve
                  </div>
                )}

                {/* Project Image or Name */}
                {project.image ? (
                  <div className="absolute inset-0">
                    <img
                      src={project.image.startsWith("/") ? `${assetPath}${project.image}` : project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-4 pt-12 sm:px-6 sm:pb-5">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white text-center text-balance leading-tight drop-shadow-md">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                ) : (
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center text-balance z-10">
                    {project.title}
                  </h3>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 z-20 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 sm:gap-4">
                  {project.image && (
                    <a
                      href={project.image.startsWith("/") ? `${assetPath}${project.image}` : project.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 sm:p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                      aria-label="Visualizar imagem"
                    >
                      <Eye className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </a>
                  )}
                  {project.category === "n8n-ai" ? (
                    <div className="flex items-center gap-2">
                      <span className="px-3.5 py-1.5 rounded-full bg-white/20 border border-white/30 backdrop-blur-sm text-white text-xs font-medium shadow-md">
                        Fluxo de Automação
                      </span>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 sm:p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                          aria-label="Abrir projeto no GitHub"
                        >
                          <Github className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </a>
                      )}
                    </div>
                  ) : (
                    <>
                      {project.liveUrl && !isUpcoming && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 sm:p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                          aria-label="Ver projeto"
                        >
                          <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </a>
                      )}
                      {isUpcoming && (
                        <span
                          className="p-2.5 sm:p-3 rounded-full bg-white/20 text-white text-xs font-medium cursor-not-allowed"
                        >
                          Em breve
                        </span>
                      )}
                      {project.githubUrl && !isUpcoming && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 sm:p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                          aria-label="Ver código"
                        >
                          <Github className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </a>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Project Info */}
              <div className="p-4 sm:p-6">
                <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 leading-relaxed text-pretty">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.tags.map((tag: string, i: number) => (
                    <span
                      key={i}
                      className="px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-full bg-muted text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="mt-5 w-full">Ver detalhes</Button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>{project.title}</DialogTitle>
                      <DialogDescription>{project.description}</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-5 text-sm leading-relaxed">
                      <section>
                        <h4 className="mb-1 font-semibold">Problema</h4>
                        <p className="text-muted-foreground">{projectDetails[project.slug]?.problem ?? project.description}</p>
                      </section>
                      <section>
                        <h4 className="mb-1 font-semibold">O que eu fiz</h4>
                        <p className="text-muted-foreground">{projectDetails[project.slug]?.contribution ?? project.description}</p>
                      </section>
                      <section>
                        <h4 className="mb-2 font-semibold">Ferramentas</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">{tag}</span>)}
                        </div>
                      </section>
                      <section>
                        <h4 className="mb-1 font-semibold">Resultado</h4>
                        <p className="text-muted-foreground">[resultado a preencher]</p>
                      </section>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            )
          })}
          
          {filteredProjects.length === 0 && (
            <div className="col-span-full text-center py-12 fade-in">
              <p className="text-muted-foreground text-lg">Nenhum projeto encontrado nesta categoria.</p>
            </div>
          )}
        </div>

        {/* View All Button */}
        {visibleCount < filteredProjects.length && (
          <div className="text-center mt-8 sm:mt-10 md:mt-12 fade-in">
            <Button
              onClick={() => setVisibleCount(filteredProjects.length)}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto gap-2 border-primary/30 hover:bg-primary/10 cursor-pointer"
            >
              {t("projects.more_projects")}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
