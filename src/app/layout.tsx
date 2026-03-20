import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Synthi-Ehealth — National Health Digital Backbone | Sovereign. Trusted. Interoperable.',
  description: 'L\'Infrastructure de Vérité Médicale : souveraineté patient (SSI), confiance cryptographique (Hyperledger Fabric), interopérabilité native (FHIR R4/R5).',
  keywords: 'NHDB, SANUS, VeriCare, VITALIS, eHealth, SSI, Hyperledger Fabric, FHIR, digital health, blockchain healthcare',
  authors: [{ name: 'Synthi-Ehealth' }],
  openGraph: {
    title: 'Synthi-Ehealth — National Health Digital Backbone',
    description: 'L\'Infrastructure de Vérité Médicale qui remplace la confiance administrative par la confiance cryptographique.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Synthi-Ehealth — National Health Digital Backbone',
    description: 'Sovereign. Trusted. Interoperable. L\'Infrastructure de Vérité Médicale.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#060b18] text-white antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
