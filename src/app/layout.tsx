import type { Metadata } from 'next'
import './globals.css'
import { DesignProvider } from '@/components/design/DesignProvider'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { NextCTA } from '@/components/layout/NextCTA'
import { CookieConsent } from '@/components/consent/CookieConsent'
import { SITE_URL, SITE_NAME, PUBLISHER } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'NHDB — National Health Digital Backbone',
    template: '%s · NHDB',
  },
  description:
    'NHDB relie hôpitaux, laboratoires, pharmacies, assureurs et citoyens sur une infrastructure nationale de santé souveraine bâtie sur Hyperledger Fabric, éditée par SYNTHI-AI.',
  keywords:
    'NHDB, SANUS, VeriCare, VITALIS, NHDB Intelligence, eHealth, Hyperledger Fabric, Hyperledger Indy, HL7 FHIR, santé numérique, SYNTHI-AI',
  applicationName: SITE_NAME,
  authors: [{ name: PUBLISHER }],
  creator: PUBLISHER,
  publisher: PUBLISHER,
  category: 'health technology',
  alternates: {
    canonical: SITE_URL,
    languages: {
      'fr-FR': SITE_URL,
      'en-US': SITE_URL,
    },
  },
  openGraph: {
    title: 'NHDB — National Health Digital Backbone',
    description: 'Un dossier de santé. Pour tout un pays.',
    url: SITE_URL,
    type: 'website',
    siteName: SITE_NAME,
    locale: 'fr_FR',
    alternateLocale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NHDB — National Health Digital Backbone',
    description: 'Un dossier de santé. Pour tout un pays.',
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: 'default',
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: 'National Health Digital Backbone',
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.ico`,
      publisher: { '@type': 'Organization', name: PUBLISHER },
      parentOrganization: { '@type': 'Organization', name: PUBLISHER },
      sameAs: [],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: ['fr-FR', 'en-US'],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#software`,
      name: SITE_NAME,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web, iOS, Android',
      description:
        'Infrastructure nationale de santé numérique souveraine bâtie sur Hyperledger Fabric et HL7 FHIR.',
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
      author: { '@type': 'Organization', name: PUBLISHER },
      inLanguage: ['fr-FR', 'en-US'],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <DesignProvider>
          <Header />
          {children}
          <NextCTA />
          <Footer />
          <CookieConsent />
        </DesignProvider>
      </body>
    </html>
  )
}
