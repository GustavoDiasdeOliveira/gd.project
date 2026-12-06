import { PDFDocument, StandardFonts, rgb } from "pdf-lib"
import { writeFile } from "node:fs/promises"

const pdf = await PDFDocument.create()
const regular = await pdf.embedFont(StandardFonts.Helvetica)
const bold = await pdf.embedFont(StandardFonts.HelveticaBold)
const blue = rgb(0.08, 0.45, 0.62)
const ink = rgb(0.12, 0.16, 0.2)
const muted = rgb(0.34, 0.39, 0.44)
const margin = 46
let page = pdf.addPage([595, 842])
let y = 796

function ensureSpace(height) {
  if (y - height < 42) {
    page = pdf.addPage([595, 842])
    y = 796
  }
}

function paragraph(text, { size = 9, font = regular, color = ink, lineHeight = 12, indent = 0 } = {}) {
  const maxWidth = 595 - margin * 2 - indent
  const words = text.split(/\s+/)
  let line = ""
  const lines = []
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (font.widthOfTextAtSize(candidate, size) > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  }
  if (line) lines.push(line)
  ensureSpace(lines.length * lineHeight + 3)
  for (const current of lines) {
    page.drawText(current, { x: margin + indent, y, size, font, color })
    y -= lineHeight
  }
  y -= 3
}

function section(title) {
  ensureSpace(25)
  y -= 4
  page.drawText(title.toUpperCase(), { x: margin, y, size: 10, font: bold, color: blue })
  y -= 15
}

function bullet(text) {
  page.drawText("-", { x: margin + 2, y, size: 9, font: bold, color: blue })
  paragraph(text, { size: 9, color: ink, indent: 13, lineHeight: 11.5 })
}

page.drawText("GUSTAVO DIAS DE OLIVEIRA", { x: margin, y, size: 20, font: bold, color: ink })
y -= 23
page.drawText("Analista de Inteligência de Mercado | Pricing | Qualidade de Dados", { x: margin, y, size: 10.5, font: bold, color: blue })
y -= 17
paragraph("Praia Grande, SP | Remoto/Híbrido | (13) 99189-5950 | gustavodiasdeoliveira72@gmail.com", { size: 8, color: muted, lineHeight: 10 })
paragraph("LinkedIn: linkedin.com/in/gustavodias-de-oliveira-615073299 | Portfólio: gustavodiasdeoliveira.github.io/gd.project", { size: 8, color: muted, lineHeight: 10 })

section("Resumo profissional")
paragraph("Formando em Ciência da Computação pela UNIP, com conclusão prevista para dezembro de 2026. Experiência em Inteligência de Mercado, Pricing e Qualidade de Dados na Zukkin, com auditoria de pesquisas de preço, pareamento de SKUs, saneamento de bases e detecção de anomalias. Na Mar Brasil, desenvolvo workflows n8n e um painel web para acompanhamento de execuções. Busco oportunidade júnior em Inteligência de Mercado e Pricing, com automação de dados como diferencial.")

section("Experiência profissional")
paragraph("Zukkin Inteligência de Preços | Estagiário de Qualidade e Inteligência de Mercado | 2024–2025", { size: 9.5, font: bold, color: ink, lineHeight: 12 })
bullet("Auditoria de pesquisas de preço em campo: Varredura e Pesquisa de Site, Master, Pesquisa PP e Encarte.")
bullet("Pareamento de SKUs considerando marca, embalagem, gramatura, especificações e EAN; saneamento e padronização de bases.")
bullet("Identificação de anomalias e apoio a benchmarking, Índice de Competitividade e KPIs; Pesquisa PP com margem de 30%, calculadora PP e evidências com print, planilha e data/hora.")
bullet("Desenvolvi o ZBOT, chatbot interno em n8n (Mary), que orientava pesquisadores nos processos de Varredura, Master, Pesquisa PP e Encarte.")

paragraph("Mar Brasil | Estagiário de TI, Suporte e Automações com IA | Dez/2025–atual", { size: 9.5, font: bold, color: ink, lineHeight: 12 })
bullet("Criação e manutenção de workflows n8n em produção, integrando APIs, bancos de dados, e-mail e sistemas corporativos.")
bullet("Desenvolvi painel web em Next.js e Firebase para monitorar execuções, com rastreabilidade e alertas automáticos de erro.")
bullet("Suporte de TI, gestão de dispositivos com IBM MaaS360 e registro de ativos via Auvo 2.0.")

section("Competências e ferramentas")
paragraph("Inteligência de Mercado e Pricing: pesquisa de preços, análise competitiva, benchmarking, pareamento de SKUs, Índice de Competitividade e KPIs.")
paragraph("Qualidade de Dados: auditoria, saneamento, padronização, validação e detecção de anomalias.")
paragraph("Ferramentas: Excel, Google Sheets, SQL, PostgreSQL, Power BI (em desenvolvimento), Python (em desenvolvimento), n8n, APIs REST, Webhooks, Supabase, Redis, RD Station, Evolution API, Firebase, Lovable e v0.")

section("Projetos selecionados")
paragraph("Orça+ | Aplicação de finanças pessoais desenvolvida com React e Supabase, com interface e banco de dados relacional próprios.")
paragraph("Painel de automações — Mar Brasil | Painel web em Next.js e Firebase para acompanhar execuções de workflows n8n.")
paragraph("Agentes de IA freelance | Rancho da Praia (atendimento e reservas), Thiago (cadastro e plano alimentar de 7 dias) e Sofia / Clínica Vita Saúde (respostas a dúvidas e agendamentos).")

section("Formação acadêmica")
paragraph("Bacharelado em Ciência da Computação — UNIP, Universidade Paulista | Conclusão prevista: dezembro de 2026", { size: 9.2, font: bold })

const bytes = await pdf.save()
await writeFile(new URL("../public/Curriculo_Gustavo_Inteligencia_de_Mercado.pdf", import.meta.url), bytes)
