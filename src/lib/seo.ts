import type { Metadata } from 'next'

// Canonical production domain for the NHDB vitrine (sub-domain of SYNTHI-AI).
export const SITE_URL = 'https://health.synthi-ai.com'
export const SITE_NAME = 'NHDB'
export const PUBLISHER = 'SYNTHI-AI'

// Centralised per-page SEO table. Descriptions are adapted from the real
// French content of each page (eyebrow / h / l) to stay faithful and unique.
type PageSeo = {
  path: string
  title: string
  description: string
  keywords?: string
}

export const PAGES_SEO: Record<string, PageSeo> = {
  home: {
    path: '/',
    title: 'NHDB — National Health Digital Backbone',
    description:
      'NHDB relie hôpitaux, laboratoires, pharmacies, assureurs et citoyens sur une infrastructure nationale de santé souveraine bâtie sur Hyperledger Fabric.',
    keywords:
      'NHDB, santé numérique, infrastructure nationale de santé, Hyperledger Fabric, dossier patient, SYNTHI-AI',
  },
  platform: {
    path: '/platform',
    title: 'Plateforme NHDB',
    description:
      "L'architecture d'un système de santé numérique : les données entrent par les établissements, sont normalisées par le Core, vérifiées par VeriCare et rendues au patient par VITALIS.",
    keywords: 'plateforme NHDB, NHDB Core, VeriCare, VITALIS, HL7 FHIR, architecture santé',
  },
  ledger: {
    path: '/ledger',
    title: 'Registres — Hyperledger Fabric & Indy',
    description:
      "La confiance inscrite dans l'infrastructure. Hyperledger Fabric prouve chaque acte de soin, Hyperledger Indy prouve chaque identité. Aucune donnée médicale n'est inscrite au registre.",
    keywords: 'Hyperledger Fabric, Hyperledger Indy, registre distribué, preuve, identité souveraine',
  },
  intel: {
    path: '/intel',
    title: 'NHDB Intelligence',
    description:
      "L'IA médicale d'un pays, entraînée et hébergée chez lui : lire les dossiers, comprendre les comptes rendus, coder les actes et repérer les épidémies, sous le contrôle des soignants.",
    keywords: 'NHDB Intelligence, IA médicale, NLP clinique, LLM médical, codage CIM-10, SNOMED',
  },
  solutions: {
    path: '/solutions',
    title: 'Solutions NHDB',
    description:
      "Des réponses pour chaque étape du parcours de soins : NHDB couvre la prise en charge, le suivi et la coordination entre tous les acteurs du système de santé.",
    keywords: 'solutions santé, parcours de soins, coordination, NHDB',
  },
  actors: {
    path: '/actors',
    title: 'Pour qui — Acteurs NHDB',
    description:
      'Chaque acteur voit ce dont il a besoin, rien de plus. Ministères, hôpitaux, laboratoires, pharmacies, assureurs, chercheurs et citoyens sur une même infrastructure NHDB.',
    keywords: 'acteurs santé, ministère, hôpital, laboratoire, assureur, chercheur, patient',
  },
  vericare: {
    path: '/vericare',
    title: 'VeriCare — La preuve intégrée au soin',
    description:
      "VeriCare n'enregistre aucune donnée médicale sur le registre Hyperledger Fabric : seule une empreinte cryptographique y est ancrée, prouvant qu'un document n'a pas été modifié.",
    keywords: 'VeriCare, preuve cryptographique, Hyperledger Fabric, intégrité, acte de soin',
  },
  vitalis: {
    path: '/vitalis',
    title: 'VITALIS — Votre santé dans votre main',
    description:
      "VITALIS est l'application patient de NHDB : gratuite, disponible sur iOS et Android, utilisable hors connexion pour garder le contrôle de votre santé.",
    keywords: 'VITALIS, application patient, dossier de santé mobile, iOS, Android',
  },
  data: {
    path: '/data',
    title: 'Données et conformité',
    description:
      "Les données de santé d'un pays restent dans ce pays. NHDB garantit un hébergement national, la souveraineté et la conformité des données de santé de bout en bout.",
    keywords: 'souveraineté des données, conformité, hébergement national, protection santé',
  },
  research: {
    path: '/research',
    title: 'Stockage et recherche',
    description:
      'Des données de santé qui servent la science sans exposer un seul patient : NHDB ouvre aux chercheurs accrédités un accès encadré à des données anonymisées.',
    keywords: 'recherche santé, données anonymisées, OMOP, entrepôt de données, cohortes',
  },
  resources: {
    path: '/resources',
    title: 'Développeurs — Construire sur NHDB',
    description:
      "Construisez sur NHDB : une API FHIR standard, des SDK et un environnement de test pour connecter votre logiciel de santé en quelques jours.",
    keywords: 'API FHIR, SDK, développeurs, intégration, environnement de test, HL7 FHIR',
  },
  about: {
    path: '/about',
    title: 'À propos de NHDB',
    description:
      "NHDB est conçue par SYNTHI-AI avec des ministères, des hôpitaux et des soignants, pour qu'aucun patient ne soit soigné sans son historique. L'infrastructure de santé que l'Afrique mérite.",
    keywords: 'à propos NHDB, SYNTHI-AI, mission, santé Afrique, infrastructure nationale',
  },
  contact: {
    path: '/contact',
    title: 'Contact',
    description:
      "Parlons de votre système de santé. Ministère, hôpital, laboratoire, assureur ou chercheur : l'équipe NHDB vous répond sous deux jours ouvrés.",
    keywords: 'contact NHDB, démo, pilote, système de santé, SYNTHI-AI',
  },
}

// Builds a complete, per-page Metadata object (title, description, keywords,
// canonical, Open Graph and Twitter) for a given page id.
export function buildMetadata(pageId: keyof typeof PAGES_SEO): Metadata {
  const page = PAGES_SEO[pageId]
  const url = `${SITE_URL}${page.path}`
  const isHome = pageId === 'home'

  return {
    title: isHome ? { absolute: page.title } : page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: url,
      languages: {
        'fr-FR': url,
        'en-US': url,
      },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      type: 'website',
      siteName: SITE_NAME,
      locale: 'fr_FR',
      alternateLocale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
    },
  }
}
