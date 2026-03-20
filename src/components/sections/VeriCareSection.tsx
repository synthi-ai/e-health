"use client";

import { Fingerprint, FileSignature, HandHelping, Shield } from 'lucide-react';

const trustPillars = [
  {
    icon: Fingerprint,
    title: 'Identit\u00e9 (SSI)',
    description:
      'Decentralized Identifiers (DIDs) pour patients, praticiens et \u00e9tablissements. Verifiable Credentials \u00e9mis et v\u00e9rifi\u00e9s sans autorit\u00e9 centrale.',
  },
  {
    icon: HandHelping,
    title: 'Consentement',
    description:
      'Gestion dynamique du consentement patient via smart contracts Hyperledger Fabric. R\u00e9vocation granulaire en temps r\u00e9el.',
  },
  {
    icon: FileSignature,
    title: 'Preuve d\u2019Acte',
    description:
      'Chaque observation m\u00e9dicale est sign\u00e9e Ed25519 par le praticien et ancr\u00e9e on-chain. Preuve irr\u00e9futable.',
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
  'AES-256',
  'TLS 1.3',
  'Zero-Knowledge Proofs',
  'FHIR R4/R5',
  'mTLS',
  'Ed25519',
  'DID:Indy',
  'PBFT Consensus',
];

const VeriCareSection = () => {
  return (
    <section id="vericare" className="section-dark py-24 lg:py-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto animate-fade-in-up">
          <p className="eyebrow mb-4">VeriCare &mdash; Couche de Confiance</p>
          <h2 className="heading-display mb-6">
            <span className="text-gradient">Int\u00e9grit\u00e9.</span>{' '}
            Consentement.{' '}
            <span className="text-gradient">Preuve.</span>
          </h2>
          <p className="text-lg text-blue-200/70 leading-relaxed">
            VeriCare garantit que chaque donn\u00e9e est authentique, chaque acc\u00e8s autoris\u00e9,
            et chaque acte m\u00e9dical cryptographiquement prouv\u00e9.
          </p>
        </div>

        {/* 3 Trust Pillars */}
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
              <h3 className="text-xl font-semibold text-white mb-3">
                {pillar.title}
              </h3>
              <p className="text-blue-200/60 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Hybrid Storage Model */}
        <div className="max-w-4xl mx-auto mb-20 animate-fade-in-up">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-white mb-3">
              Stockage <span className="text-gradient">Hybride</span>
            </h3>
            <p className="text-blue-200/60">
              S\u00e9paration stricte entre preuve, donn\u00e9es et historique.
            </p>
          </div>

          <div className="space-y-4">
            {storageModel.map((item, index) => (
              <div
                key={index}
                className={`card-glass p-6 flex flex-col sm:flex-row sm:items-center gap-4`}
              >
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
        </div>

        {/* Trust Badges */}
        <div className="animate-fade-in-up">
          <div className="flex flex-wrap justify-center gap-3">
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
      </div>
    </section>
  );
};

export default VeriCareSection;
