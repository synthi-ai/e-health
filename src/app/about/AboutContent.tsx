"use client";

import {
  Fingerprint, FileCheck, Workflow, ShieldAlert,
  Rocket, Building2, Globe, Sparkles,
  Users,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/ui/CTABanner';

const principles = [
  {
    icon: Fingerprint,
    title: 'Souverainet\u00e9 Individuelle (SSI)',
    description: 'Le patient est propri\u00e9taire souverain de son identit\u00e9 num\u00e9rique. DIDs et Verifiable Credentials via Hyperledger Indy.',
    tech: 'Hyperledger Indy',
  },
  {
    icon: FileCheck,
    title: 'Immuabilit\u00e9 des Actes',
    description: 'Chaque \u00e9v\u00e9nement m\u00e9dical est une transaction sign\u00e9e et ancr\u00e9e dans la blockchain. Aucune alt\u00e9ration possible.',
    tech: 'Hyperledger Fabric',
  },
  {
    icon: Workflow,
    title: 'Architecture Event-Driven',
    description: 'Microservices asynchrones communicant via Event Backbone (Kafka/NATS) pour une scalabilit\u00e9 nationale.',
    tech: 'Kafka / NATS',
  },
  {
    icon: ShieldAlert,
    title: 'Confiance Z\u00e9ro',
    description: 'mTLS syst\u00e9matique, identit\u00e9 d\u00e9centralis\u00e9e, signatures cryptographiques partout. Aucune confiance implicite.',
    tech: 'Zero-Trust',
  },
];

const phases = [
  {
    icon: Rocket,
    phase: 'Phase 1',
    duration: '6 mois',
    title: 'Fondations',
    items: ['VeriCare (identit\u00e9 SSI)', 'SANUS-Core (Event Backbone)', '3 microservices pilotes'],
  },
  {
    icon: Building2,
    phase: 'Phase 2',
    duration: '12 mois',
    title: 'Expansion clinique',
    items: ['Care Delivery + Lab + Pharma', '5 \u00e9tablissements pilotes', 'SANUS-Link (int\u00e9grations FHIR)'],
  },
  {
    icon: Globe,
    phase: 'Phase 3',
    duration: '18 mois',
    title: 'Couverture nationale',
    items: ['Sant\u00e9 Publique + Financement', 'Urgences + VITALIS', 'SANUS-Data (analytics)'],
  },
  {
    icon: Sparkles,
    phase: 'Phase 4',
    duration: '24+ mois',
    title: 'Intelligence & Scale',
    items: ['D\u00e9ploiement national complet', 'Recherche + donn\u00e9es anonymis\u00e9es', 'IA m\u00e9dicale pr\u00e9dictive'],
  },
];

const AboutContent = () => {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 section-dark">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="\u00c0 propos"
            title="L'Infrastructure de"
            titleAccent="V\u00e9rit\u00e9 M\u00e9dicale"
            subtitle="Nous construisons l\u2019infrastructure de sant\u00e9 num\u00e9rique qui remplace la confiance administrative par la confiance cryptographique."
          />
        </div>
      </section>

      {/* Vision */}
      <section className="section-muted py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Notre <span className="text-gradient">Vision</span>
            </h2>
            <p className="text-lg text-blue-200/70 leading-relaxed mb-6">
              Dans un monde o\u00f9 la sant\u00e9 num\u00e9rique est fragmentée, nous croyons qu&apos;une infrastructure souveraine,
              interop\u00e9rable et cryptographiquement s\u00e9curis\u00e9e peut transformer la qualit\u00e9 des soins
              pour des millions de personnes.
            </p>
            <p className="text-lg text-blue-200/70 leading-relaxed">
              NHDB n&apos;est pas un simple dossier m\u00e9dical \u00e9lectronique. C&apos;est un &eacute;cosyst\u00e8me complet
              qui garantit que chaque donn\u00e9e est authentique, chaque acc\u00e8s autoris\u00e9,
              et chaque acte m\u00e9dical cryptographiquement prouv\u00e9.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section id="principles" className="section-dark py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Trust-by-Design"
            title="Principes"
            titleAccent="Fondateurs"
            subtitle="La confiance n'est pas une couche ajout\u00e9e apr\u00e8s coup. Elle est inscrite dans chaque ligne de code."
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

      {/* Roadmap */}
      <section id="roadmap" className="section-muted py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Roadmap"
            title="D\u00e9ploiement en"
            titleAccent="4 Phases"
            subtitle="Une approche progressive : valider, \u00e9tendre, couvrir, optimiser."
          />

          <div className="relative max-w-5xl mx-auto">
            <div className="hidden lg:block absolute top-[3.25rem] left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
            <div className="grid lg:grid-cols-4 gap-8">
              {phases.map((phase, index) => (
                <div
                  key={index}
                  className="relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="hidden lg:flex justify-center mb-6">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 border-2 border-cyan-500/40 flex items-center justify-center z-10 relative">
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    </div>
                  </div>
                  <div className="card-glass-hover p-6 text-center lg:text-left">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto lg:mx-0 mb-4">
                      <phase.icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                      <span className="text-sm font-bold text-gradient">{phase.phase}</span>
                      <span className="text-xs text-blue-200/40">{phase.duration}</span>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-3">{phase.title}</h4>
                    <ul className="space-y-2">
                      {phase.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-blue-200/60">
                          <div className="w-1 h-1 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Placeholder */}
      <section id="team" className="section-dark py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="\u00c9quipe"
            title="Les Experts Derri\u00e8re"
            titleAccent="NHDB"
            subtitle="Une \u00e9quipe multidisciplinaire d\u2019ing\u00e9nieurs, m\u00e9decins et experts en s\u00e9curit\u00e9."
          />
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <div className="card-glass p-12">
              <Users className="w-16 h-16 text-cyan-400/30 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-white mb-3">Nous recrutons</h3>
              <p className="text-blue-200/50 mb-6">
                Rejoignez notre \u00e9quipe pour construire l&apos;infrastructure de sant\u00e9 de demain.
              </p>
              <a href="/contact" className="pill-btn pill-btn-primary inline-flex">
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Pr\u00eat \u00e0 construire"
        titleAccent="l\u2019avenir de la sant\u00e9 ?"
        subtitle="D\u00e9couvrez comment rejoindre l\u2019\u00e9cosyst\u00e8me NHDB."
      />
    </>
  );
};

export default AboutContent;
