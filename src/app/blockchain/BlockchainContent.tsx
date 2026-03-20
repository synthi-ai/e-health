"use client";

import {
  Fingerprint, FileSignature, HandHelping, Shield,
  Check,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/ui/CTABanner';

const trustPillars = [
  {
    icon: Fingerprint,
    title: 'Identit\u00e9 (SSI)',
    description: 'Decentralized Identifiers (DIDs) pour patients, praticiens et \u00e9tablissements. Verifiable Credentials \u00e9mis et v\u00e9rifi\u00e9s sans autorit\u00e9 centrale.',
  },
  {
    icon: HandHelping,
    title: 'Consentement',
    description: 'Gestion dynamique du consentement patient via smart contracts Hyperledger Fabric. R\u00e9vocation granulaire en temps r\u00e9el.',
  },
  {
    icon: FileSignature,
    title: 'Preuve d\u2019Acte',
    description: 'Chaque observation m\u00e9dicale est sign\u00e9e Ed25519 par le praticien et ancr\u00e9e on-chain. Preuve irr\u00e9futable.',
  },
];

const storageModel = [
  {
    layer: 'On-chain',
    what: 'Ancrage cryptographique (hash)',
    examples: 'Preuve d\u2019existence, consentement, r\u00e9vocation',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10 border-cyan-500/20',
  },
  {
    layer: 'Off-chain',
    what: 'Donn\u00e9es m\u00e9dicales chiffr\u00e9es',
    examples: 'Observations FHIR, imagerie, rapports',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    layer: 'Event Store',
    what: '\u00c9v\u00e9nements canoniques (append-only)',
    examples: 'Historique complet, audit trail, replay',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
  },
];

const trustBadges = [
  'AES-256', 'TLS 1.3', 'Zero-Knowledge Proofs', 'FHIR R4/R5',
  'mTLS', 'Ed25519', 'DID:Indy', 'PBFT Consensus',
];

const canonicalEvent = `{
  "eventType": "ObservationRecorded",
  "issuerDID": "did:indy:medecin-id",
  "subjectDID": "did:indy:patient-id",
  "payload": {
    "type": "BloodPressure",
    "value": "120/80",
    "unit": "mmHg"
  },
  "signature": "Ed25519:base64-proof...",
  "blockchainAnchor": "fabric-tx-hash"
}`;

const BlockchainContent = () => {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="VeriCare \u2014 Couche de Confiance"
            title="Blockchain &"
            titleAccent="Confiance Cryptographique"
            subtitle="VeriCare garantit que chaque donn\u00e9e est authentique, chaque acc\u00e8s autoris\u00e9, et chaque acte m\u00e9dical cryptographiquement prouv\u00e9."
          />
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="section-muted py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="heading-display mb-4">
              <span className="text-gradient">Int\u00e9grit\u00e9.</span>{' '}
              Consentement.{' '}
              <span className="text-gradient">Preuve.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
            {trustPillars.map((pillar, index) => (
              <div
                key={index}
                className="card-glass-hover p-8 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
                  <pillar.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{pillar.title}</h3>
                <p className="text-blue-200/60 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hybrid Storage */}
      <section className="section-dark py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="heading-display mb-4">
                Stockage <span className="text-gradient">Hybride</span>
              </h2>
              <p className="text-blue-200/60 text-lg">
                S\u00e9paration stricte entre preuve, donn\u00e9es et historique.
              </p>
            </div>

            <div className="space-y-4 mb-16 animate-fade-in-up">
              {storageModel.map((item, index) => (
                <div key={index} className="card-glass p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className={`px-4 py-2 rounded-lg border font-semibold text-sm ${item.bg} ${item.color} whitespace-nowrap`}>
                    {item.layer}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{item.what}</p>
                    <p className="text-blue-200/50 text-sm">{item.examples}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Code Block */}
            <div className="animate-fade-in-up delay-200">
              <h3 className="text-xl font-semibold text-white mb-6 text-center">
                \u00c9v\u00e9nement <span className="text-gradient">Canonique</span>
              </h3>
              <div className="code-block">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/[0.06]">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="ml-3 text-xs text-blue-200/40 font-mono">canonical-event.json</span>
                </div>
                <pre className="text-sm leading-relaxed overflow-x-auto">
                  <code className="text-blue-200/80">
                    {canonicalEvent.split('\n').map((line, i) => (
                      <span key={i} className="block">
                        <span className="text-blue-200/20 select-none mr-4 inline-block w-5 text-right">{i + 1}</span>
                        {line.includes('"') && line.includes(':')
                          ? <>
                              <span className="text-cyan-400">{line.split(':')[0]}</span>
                              <span className="text-blue-200/40">:</span>
                              <span className="text-emerald-400">{line.split(':').slice(1).join(':')}</span>
                            </>
                          : <span className="text-blue-200/60">{line}</span>
                        }
                      </span>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="section-muted py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in-up">
            {trustBadges.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm"
              >
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-sm text-blue-200/70 font-medium">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="D\u00e9couvrez notre"
        titleAccent="infrastructure de confiance"
        subtitle="Contactez-nous pour comprendre comment VeriCare peut s\u00e9curiser vos donn\u00e9es m\u00e9dicales."
      />
    </>
  );
};

export default BlockchainContent;
