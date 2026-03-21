import type { Metadata } from 'next'
import './globals.css'
import { I18nProvider } from '@/i18n/context'

export const metadata: Metadata = {
  title: 'Synthi-Ehealth — National Health Digital Backbone | Sovereign. Trusted. Interoperable.',
  description: 'The Medical Truth Infrastructure: patient sovereignty (SSI), cryptographic trust (Hyperledger Fabric), native interoperability (FHIR R4/R5).',
  keywords: 'NHDB, SANUS, VeriCare, VITALIS, eHealth, SSI, Hyperledger Fabric, FHIR, digital health, blockchain healthcare',
  authors: [{ name: 'Synthi-Ehealth' }],
  openGraph: {
    title: 'Synthi-Ehealth — National Health Digital Backbone',
    description: 'The Medical Truth Infrastructure replacing administrative trust with cryptographic trust.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Synthi-Ehealth — National Health Digital Backbone',
    description: 'Sovereign. Trusted. Interoperable. The Medical Truth Infrastructure.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-gray-900 antialiased">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  )
}
