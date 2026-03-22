import type { Metadata } from 'next'
import './globals.css'
import { I18nProvider } from '@/i18n/context'

export const metadata: Metadata = {
  metadataBase: new URL('https://sanus.synthi-ai.com'),
  title: {
    default: 'NHDB — National Health Digital Backbone | Sovereign. Trusted. Interoperable.',
    template: '%s | NHDB',
  },
  description: 'The Medical Truth Infrastructure: patient sovereignty (SSI), cryptographic trust (Hyperledger Fabric), native interoperability (FHIR R4/R5).',
  keywords: 'NHDB, SANUS, VeriCare, VITALIS, eHealth, SSI, Hyperledger Fabric, FHIR, digital health, blockchain healthcare',
  authors: [{ name: 'NHDB' }],
  alternates: {
    canonical: '/',
    languages: { 'en': '/', 'fr': '/' },
  },
  openGraph: {
    title: 'NHDB — National Health Digital Backbone',
    description: 'The Medical Truth Infrastructure replacing administrative trust with cryptographic trust.',
    type: 'website',
    siteName: 'NHDB',
    locale: 'en_US',
    url: 'https://sanus.synthi-ai.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NHDB — National Health Digital Backbone',
    description: 'Sovereign. Trusted. Interoperable. The Medical Truth Infrastructure.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'NHDB',
  description: 'National Health Digital Backbone — The Medical Truth Infrastructure for sovereign digital health.',
  url: 'https://sanus.synthi-ai.com',
  sameAs: [],
  foundingDate: '2024',
  knowsAbout: [
    'Digital Health',
    'Electronic Health Records',
    'Blockchain Healthcare',
    'FHIR Interoperability',
    'Self-Sovereign Identity',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white text-gray-900 antialiased">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  )
}
