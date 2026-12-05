import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  title: 'Gustavo Dias | Inteligência de Mercado, Pricing e Automação com IA',
  description: 'Portfólio de Gustavo Dias de Oliveira: Inteligência de Mercado, pricing, análise de dados com Excel, Power BI e SQL, web design e automações com IA e n8n.',
  keywords: ['inteligência de mercado', 'pricing', 'pesquisa de mercado', 'qualidade de dados', 'Excel', 'Power BI', 'SQL', 'web design', 'n8n', 'automação com IA', 'APIs', 'Praia Grande', 'São Paulo'],
  authors: [{ name: 'Gustavo Dias de Oliveira' }],
  creator: 'Gustavo Dias de Oliveira',
  icons: {
    icon: '/gd.project/favicon-gustavo.png',
    shortcut: '/gd.project/favicon-gustavo.png',
    apple: '/gd.project/favicon-gustavo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://gustavodiasdeoliveira.com',
    title: 'Gustavo Dias | Inteligência de Mercado & Automação com IA',
    description: 'Inteligência de Mercado, pricing, qualidade de dados e automações com IA e n8n.',
    siteName: 'Gustavo Dias',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gustavo Dias | Inteligência de Mercado & Automação com IA',
    description: 'Analista júnior de Inteligência de Mercado, pricing e qualidade de dados; automações com IA e n8n para projetos freelance.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

import { LanguageProvider } from "@/context/LanguageContext"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark bg-background">
      <body className={`${poppins.className} font-sans antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
