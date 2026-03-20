"use client";

import {
  Globe, Server, ShieldCheck, HeartPulse,
  Check, Zap, Database, Link2,
  Fingerprint, FileSignature, HandHelping,
  Smartphone, Video, HeartPulse as Heart,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/ui/CTABanner';

const layers = [
  {
    id: 'nhdb',
    number: '01',
    name: 'NHDB',
    role: 'Programme National',
    icon: Globe,
    description: 'Le cadre strat\u00e9gique national pour la transformation digitale de la sant\u00e9. NHDB d\u00e9finit la vision, la gouvernance et les standards d\u2019interop\u00e9rabilit\u00e9.',
    features: [
      'Cadre strat\u00e9gique national de e-Sant\u00e9',
      'Gouvernance multi-parties prenantes',
      'Standards d\u2019interop\u00e9rabilit\u00e9 FHIR R4/R5',
      'Conformit\u00e9 r\u00e9glementaire et l\u00e9gale',
      'Indicateurs de performance nationaux',
      'Partenariats internationaux (OMS, HL7)',
    ],
    techBadges: ['FHIR R4/R5', 'HL7', 'IHE', 'OpenHIE'],
  },
  {
    id: 'sanus',
    number: '02',
    name: 'SANUS',
    role: 'Architecture Op\u00e9rationnelle',
    icon: Server,
    description: 'Le noyau technique de la plateforme. SANUS est l\u2019Event Backbone national qui g\u00e8re l\u2019ingestion, le routage et la persistance de tous les \u00e9v\u00e9nements m\u00e9dicaux.',
    features: [
      'SANUS-Core : Event Backbone (Kafka/NATS)',
      'SANUS-Link : Int\u00e9gration FHIR & connecteurs HL7',
      'SANUS-Data : Stockage distribu\u00e9 & Data Lake',
      'API Gateway s\u00e9curis\u00e9',
      'Microservices ind\u00e9pendants et scalables',
      '10,000+ transactions par seconde',
    ],
    techBadges: ['Kafka', 'NATS', 'FHIR', 'gRPC', 'GraphQL'],
  },
  {
    id: 'vericare',
    number: '03',
    name: 'VeriCare',
    role: 'Couche de Confiance',
    icon: ShieldCheck,
    description: 'La couche de confiance cryptographique. VeriCare garantit l\u2019authenticit\u00e9 des donn\u00e9es, l\u2019autorisation des acc\u00e8s et la preuve irr\u00e9futable de chaque acte m\u00e9dical.',
    features: [
      'Identit\u00e9 d\u00e9centralis\u00e9e (SSI) via Hyperledger Indy',
      'Consentement dynamique on-chain',
      'Preuve d\u2019acte via signatures Ed25519',
      'Stockage hybride (on-chain / off-chain)',
      'Zero-Knowledge Proofs',
      'Audit trail immuable',
    ],
    techBadges: ['Hyperledger Fabric', 'Indy', 'Ed25519', 'mTLS'],
  },
  {
    id: 'vitalis',
    number: '04',
    name: 'VITALIS',
    role: '\u00c9cosyst\u00e8me de Services',
    icon: HeartPulse,
    description: 'L\u2019\u00e9cosyst\u00e8me d\u2019applications terrain. VITALIS offre les services concrets aux m\u00e9decins, patients et \u00e9tablissements de sant\u00e9.',
    features: [
      'Portail patient avec dossier personnel',
      'T\u00e9l\u00e9consultations s\u00e9curis\u00e9es',
      'Gestion des urgences et orientation',
      'Carnet vaccinal num\u00e9rique',
      'Suivi sant\u00e9 pr\u00e9ventive et IoT',
      'Tableau de bord clinique',
    ],
    techBadges: ['React', 'Next.js', 'React Native', 'PWA'],
  },
];

const PlatformContent = () => {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 section-dark">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Plateforme"
            title="Le Mod\u00e8le des"
            titleAccent="4 Couches"
            subtitle="Une architecture modulaire qui s\u00e9pare clairement la vision politique, l\u2019infrastructure technique, la confiance et l\u2019exp\u00e9rience utilisateur."
          />

          {/* Interactive Layer Diagram */}
          <div className="max-w-3xl mx-auto mb-8">
            {layers.map((layer, index) => (
              <a
                key={layer.id}
                href={`#${layer.id}`}
                className="platform-layer group block mb-3 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-bold text-gradient opacity-50 w-8 text-center flex-shrink-0">
                    {layer.number}
                  </div>
                  <layer.icon className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <div className="flex-1">
                    <span className="text-white font-semibold">{layer.name}</span>
                    <span className="text-blue-200/40 text-sm ml-2">{layer.role}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Layer Sections */}
      {layers.map((layer, index) => (
        <section
          key={layer.id}
          id={layer.id}
          className={`py-24 lg:py-32 ${index % 2 === 0 ? 'section-muted' : 'section-dark'}`}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Left: Info */}
                <div className="animate-fade-in-up">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                      <layer.icon className="w-7 h-7 text-cyan-400" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gradient">{layer.name}</h2>
                      <p className="text-blue-200/50">{layer.role}</p>
                    </div>
                  </div>

                  <p className="text-blue-200/70 leading-relaxed text-lg mb-8">
                    {layer.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {layer.techBadges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Features */}
                <div className="animate-fade-in-up delay-200">
                  <div className="card-glass p-8">
                    <h3 className="text-lg font-semibold text-white mb-6">Fonctionnalit\u00e9s cl\u00e9s</h3>
                    <ul className="space-y-4">
                      {layer.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-cyan-400" />
                          </div>
                          <span className="text-blue-200/70 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CTABanner
        title="Pr\u00eat \u00e0 explorer"
        titleAccent="notre plateforme ?"
        subtitle="Contactez-nous pour une d\u00e9monstration personnalis\u00e9e de l\u2019architecture NHDB."
      />
    </>
  );
};

export default PlatformContent;
