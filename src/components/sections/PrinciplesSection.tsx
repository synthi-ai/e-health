"use client";

import { Fingerprint, FileCheck, Workflow, ShieldAlert } from 'lucide-react';

const principles = [
  {
    icon: Fingerprint,
    title: 'Souverainet\u00e9 Individuelle (SSI)',
    description:
      'Le patient est propri\u00e9taire souverain de son identit\u00e9 num\u00e9rique. DIDs et Verifiable Credentials via Hyperledger Indy.',
    tech: 'Hyperledger Indy',
  },
  {
    icon: FileCheck,
    title: 'Immuabilit\u00e9 des Actes',
    description:
      'Chaque \u00e9v\u00e9nement m\u00e9dical est une transaction sign\u00e9e et ancr\u00e9e dans la blockchain. Aucune alt\u00e9ration possible.',
    tech: 'Hyperledger Fabric',
  },
  {
    icon: Workflow,
    title: 'Architecture Event-Driven',
    description:
      'Microservices asynchrones communicant via Event Backbone (Kafka/NATS) pour une scalabilit\u00e9 nationale.',
    tech: 'Kafka / NATS',
  },
  {
    icon: ShieldAlert,
    title: 'Confiance Z\u00e9ro',
    description:
      'mTLS syst\u00e9matique, identit\u00e9 d\u00e9centralis\u00e9e, signatures cryptographiques partout. Aucune confiance implicite.',
    tech: 'Zero-Trust',
  },
];

const PrinciplesSection = () => {
  return (
    <section id="principles" className="section-dark py-24 lg:py-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto animate-fade-in-up">
          <p className="eyebrow mb-4">Trust-by-Design</p>
          <h2 className="heading-display mb-6">
            Principes{' '}
            <span className="text-gradient">Fondateurs</span>
          </h2>
          <p className="text-lg text-blue-200/70 leading-relaxed">
            La confiance n&apos;est pas une couche ajout&eacute;e apr&egrave;s coup.
            Elle est inscrite dans chaque ligne de code, chaque \u00e9change, chaque identit\u00e9.
          </p>
        </div>

        {/* Principles Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="card-glass-hover p-8 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
                <principle.icon className="w-6 h-6 text-cyan-400" />
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {principle.title}
              </h3>
              <p className="text-blue-200/60 leading-relaxed mb-4">
                {principle.description}
              </p>

              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {principle.tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrinciplesSection;
