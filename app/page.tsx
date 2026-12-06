import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { Services } from "@/components/landing/services"
import { Process } from "@/components/landing/process"
import { Projects } from "@/components/landing/projects"
import { MarketDashboard } from "@/components/landing/market-dashboard"
import { Experience } from "@/components/landing/experience"
import { Technologies } from "@/components/landing/technologies"
import { Certificates } from "@/components/landing/certificates"
import { About } from "@/components/landing/about"
import { Contact } from "@/components/landing/contact"
import { Footer } from "@/components/landing/footer"
import { WhatsAppButton } from "@/components/landing/whatsapp-button"
import { ScrollProgress } from "@/components/landing/scroll-progress"
import { cms } from "@/lib/cms"

export default async function LandingPage() {
  const entries = await cms.getEntries("projects")
  const projects = [...entries]
    .filter((entry) => entry.data.status === "published")
    .sort((left, right) => left.data.sortOrder - right.data.sortOrder)
    .map(({ slug, title, data }) => ({
      slug,
      title,
      type: data.type,
      category: data.category,
      secondaryCategory: data.secondaryCategory,
      description: data.description,
      tags: data.tags,
      liveUrl: data.liveUrl,
      githubUrl: data.githubUrl,
      gradient: data.gradient,
      stage: data.stage,
      image: data.image,
      featured: data.featured,
    }))

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <Hero />
      <Services />
      <Process />
      <Projects projects={projects} />
      <MarketDashboard />
      <Experience />
      <Technologies />
      <Certificates />
      <About />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
