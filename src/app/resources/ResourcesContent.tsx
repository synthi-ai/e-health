"use client";

import { useState } from 'react';
import {
  BookOpen, FileText, Settings, Users,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const resources = [
  {
    id: 'whitepaper',
    icon: FileText,
    title: 'Livre Blanc',
    description: 'Architecture d\u00e9taill\u00e9e de la plateforme NHDB, principes fondateurs et feuille de route technique.',
    cta: 'T\u00e9l\u00e9charger le PDF',
  },
  {
    id: 'api',
    icon: Settings,
    title: 'Documentation API',
    description: 'R\u00e9f\u00e9rence compl\u00e8te des APIs REST et GraphQL, avec exemples de code et guides d\u2019int\u00e9gration.',
    cta: 'Consulter la doc',
  },
  {
    id: 'guides',
    icon: BookOpen,
    title: 'Guides d\u2019Int\u00e9gration',
    description: 'Guides pas-\u00e0-pas pour int\u00e9grer vos syst\u00e8mes existants avec SANUS via FHIR R4/R5 et HL7.',
    cta: 'Voir les guides',
  },
  {
    id: 'support',
    icon: Users,
    title: 'Support Technique',
    description: 'Assistance technique 24/7, base de connaissances et acc\u00e8s \u00e0 notre \u00e9quipe d\u2019experts.',
    cta: 'Contacter le support',
  },
];

const faqItems = [
  {
    question: 'Qu\u2019est-ce que NHDB ?',
    answer: 'NHDB (National Health Digital Backbone) est un programme national pour la transformation digitale de la sant\u00e9. Il d\u00e9finit l\u2019architecture, les standards et la gouvernance d\u2019un \u00e9cosyst\u00e8me de sant\u00e9 num\u00e9rique souverain.',
  },
  {
    question: 'Quelle est la diff\u00e9rence entre NHDB, SANUS, VeriCare et VITALIS ?',
    answer: 'NHDB est le programme national (vision). SANUS est l\u2019architecture technique (Event Backbone). VeriCare est la couche de confiance (blockchain, SSI). VITALIS est l\u2019\u00e9cosyst\u00e8me d\u2019applications terrain pour les m\u00e9decins et patients.',
  },
  {
    question: 'Comment int\u00e9grer nos syst\u00e8mes existants ?',
    answer: 'SANUS-Link fournit des connecteurs FHIR R4/R5 et HL7 pour int\u00e9grer les syst\u00e8mes legacy. L\u2019API Gateway s\u00e9curis\u00e9 expose des APIs REST et GraphQL. Le temps d\u2019int\u00e9gration typique est de quelques jours gr\u00e2ce \u00e0 l\u2019approche API-first.',
  },
  {
    question: 'Les donn\u00e9es patient sont-elles s\u00e9curis\u00e9es ?',
    answer: 'Oui. VeriCare utilise un mod\u00e8le de stockage hybride : les donn\u00e9es m\u00e9dicales sont chiffr\u00e9es (AES-256) off-chain, tandis que les preuves cryptographiques sont ancr\u00e9es on-chain via Hyperledger Fabric. Toutes les communications sont s\u00e9curis\u00e9es via mTLS.',
  },
  {
    question: 'Qu\u2019est-ce que la souverainet\u00e9 patient (SSI) ?',
    answer: 'La Self-Sovereign Identity (SSI) donne au patient le contr\u00f4le total sur son identit\u00e9 num\u00e9rique. Via Hyperledger Indy, chaque patient poss\u00e8de un DID (Decentralized Identifier) et peut accorder ou r\u00e9voquer l\u2019acc\u00e8s \u00e0 ses donn\u00e9es de mani\u00e8re granulaire.',
  },
  {
    question: 'Quelle est la capacit\u00e9 de la plateforme ?',
    answer: 'SANUS est con\u00e7u pour g\u00e9rer 10,000+ transactions par seconde avec une latence inf\u00e9rieure \u00e0 100ms et une disponibilit\u00e9 de 99.99%. L\u2019architecture event-driven permet une scalabilit\u00e9 horizontale illimit\u00e9e.',
  },
];

const ResourcesContent = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Ressources"
            title="Ressources &"
            titleAccent="Documentation"
            subtitle="Tout ce dont vous avez besoin pour comprendre, int\u00e9grer et d\u00e9ployer la plateforme NHDB."
          />
        </div>
      </section>

      {/* Resource Cards */}
      <section className="section-muted py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {resources.map((resource, index) => (
              <div
                key={resource.id}
                id={resource.id}
                className="card-glass-hover p-8 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
                  <resource.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{resource.title}</h3>
                <p className="text-blue-200/60 leading-relaxed mb-6">{resource.description}</p>
                <button className="inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
                  {resource.cta}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-dark py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="FAQ"
            title="Questions"
            titleAccent="Fr\u00e9quentes"
            subtitle="Les r\u00e9ponses aux questions les plus pos\u00e9es sur la plateforme NHDB."
          />

          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="card-glass overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="text-white font-medium pr-4">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-blue-200/40 flex-shrink-0 transition-transform duration-200 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-blue-200/60 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ResourcesContent;
