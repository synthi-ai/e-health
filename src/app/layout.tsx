import type { Metadata } from 'next'
import './globals.css'
import { DesignProvider } from '@/components/design/DesignProvider'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { NextCTA } from '@/components/layout/NextCTA'

export const metadata: Metadata = {
  metadataBase: new URL('https://sanus.synthi-ai.com'),
  title: {
    default: 'NHDB — National Health Digital Backbone',
    template: '%s · NHDB',
  },
  description:
    "NHDB relie hôpitaux, laboratoires, pharmacies, assureurs et citoyens sur une infrastructure nationale souveraine bâtie sur Hyperledger Fabric.",
  keywords:
    'NHDB, SANUS, VeriCare, VITALIS, eHealth, Hyperledger Fabric, Hyperledger Indy, FHIR, santé numérique',
  authors: [{ name: 'Synthi AI' }],
  openGraph: {
    title: 'NHDB — National Health Digital Backbone',
    description: 'Un dossier de santé. Pour tout un pays.',
    type: 'website',
    siteName: 'NHDB',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <DesignProvider>
          <Header />
          {children}
          <NextCTA />
          <Footer />
        </DesignProvider>
      </body>
    </html>
  )
}
