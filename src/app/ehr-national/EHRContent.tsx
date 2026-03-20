"use client";

import {
  Fingerprint, FileCheck, Workflow, ShieldAlert,
  Server, Link2, Database,
  Check, X,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/ui/CTABanner';

const principles = [
  {
    icon: Fingerprint,
    title: 'Souverainet\u00e9 Individuelle (SSI)',
    description: 'Le patient est propri\u00e9taire souverain de son identit\u00e9 num\u00e9rique via Hyperledger Indy.',
    tech: 'Hyperledger Indy',
  },
  {
    icon: FileCheck,
    title: 'Immuabilit\u00e9 des Actes',
    description: 'Chaque \u00e9v\u00e9nement m\u00e9dical est sign\u00e9 et ancr\u00e9 dans la blockchain.',
    tech: 'Hyperledger Fabric',
  },
  {
    icon: Workflow,
    title: 'Architecture Event-Driven',
    description: 'Microservices asynchrones via Event Backbone pour une scalabilit\u00e9 nationale.',
    tech: 'Kafka / NATS',
  },
  {
    icon: ShieldAlert,
    title: 'Confiance Z\u00e9ro',
    description: 'mTLS syst\u00e9matique, signatures cryptographiques partout.',
    tech: 'Zero-Trust',
  },
];

const fhirFeatures = [
  {
    icon: Server,
    name: 'FHIR Server',
    description: 'Serveur FHIR R4/R5 complet avec support des ressources Patient, Observation, Encounter, MedicationRequest et plus.',
  },
  {
    icon: Link2,
    name: 'Connecteurs HL7',
    description: 'Adaptateurs bidirectionnels pour int\u00e9grer les syst\u00e8mes legacy HL7 v2/v3 existants sans modification.',
  },
  {
    icon: Database,
    name: 'Data Lake Analytique',
    description: 'Stockage distribu\u00e9 avec Event Store append-only, FHIR Server et Data Lake pour analytics en temps r\u00e9el.',
  },
];

const criteria = [
  { label: 'Souverainet\u00e9 patient', legacy: 'Non', nhdb: 'Oui (SSI)' },
  { label: 'Interop\u00e9rabilit\u00e9', legacy: 'Difficile', nhdb: 'Native (FHIR R4/R5)' },
  { label: 'Tra\u00e7abilit\u00e9', legacy: 'Faible', nhdb: 'Totale (Fabric)' },
  { label: 'Scalabilit\u00e9', legacy: 'Limit\u00e9e', nhdb: 'Cloud-native event-driven' },
  { label: 'Fraude', legacy: 'Possible', nhdb: 'Cryptographiquement impossible' },
];

const EHRContent = () => {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="EHR National"
            title="Dossier de Sant\u00e9"
            titleAccent="\u00c9lectronique National"
            subtitle="Un dossier patient unifi\u00e9, interop\u00e9rable et souverain, construit sur les standards FHIR R4/R5 et une architecture event-driven."
          />
        </div>
      </section>

      {/* FHIR Integration */}
      <section className="section-muted py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="heading-display mb-4">
              Int\u00e9gration <span className="text-gradient">FHIR Native</span>
            </h2>
            <p className="text-blue-200/60 text-lg max-w-2xl mx-auto">
              SANUS-Link fournit une couche d&apos;int\u00e9gration compl\u00e8te pour connecter tous les syst\u00e8mes de sant\u00e9.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {fhirFeatures.map((feature, index) => (
              <div
                key={feature.name}
                className="card-glass-hover p-8 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{feature.name}</h3>
                <p className="text-blue-200/60 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section-dark py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Trust-by-Design"
            title="Principes"
            titleAccent="Fondateurs"
            subtitle="La confiance est inscrite dans chaque \u00e9change et chaque identit\u00e9."
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="card-glass-hover p-8 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
                  <principle.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{principle.title}</h3>
                <p className="text-blue-200/60 leading-relaxed mb-4">{principle.description}</p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {principle.tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section-muted py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="heading-display mb-4">
              Legacy vs <span className="text-gradient">NHDB</span>
            </h2>
          </div>
          <div className="max-w-3xl mx-auto animate-fade-in-up">
            <div className="card-glass overflow-hidden">
              <div className="grid grid-cols-3 gap-4 p-5 border-b border-white/[0.06]">
                <div className="text-sm font-semibold text-blue-200/50 uppercase tracking-wider">Crit\u00e8re</div>
                <div className="text-sm font-semibold text-red-400/70 uppercase tracking-wider text-center">Legacy</div>
                <div className="text-sm font-semibold text-cyan-400 uppercase tracking-wider text-center">NHDB</div>
              </div>
              {criteria.map((row, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-3 gap-4 p-4 items-center ${
                    index !== criteria.length - 1 ? 'border-b border-white/[0.04]' : ''
                  } hover:bg-white/[0.02] transition-colors`}
                >
                  <div className="text-sm text-white font-medium">{row.label}</div>
                  <div className="flex items-center justify-center gap-2">
                    <X className="w-4 h-4 text-red-400/60" />
                    <span className="text-sm text-red-400/60">{row.legacy}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm text-emerald-400 font-medium">{row.nhdb}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Pr\u00eat \u00e0 d\u00e9ployer votre"
        titleAccent="EHR National ?"
        subtitle="Contactez-nous pour d\u00e9couvrir comment NHDB peut transformer votre syst\u00e8me de sant\u00e9."
      />
    </>
  );
};

export default EHRContent;
