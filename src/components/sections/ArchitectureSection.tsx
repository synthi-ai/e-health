"use client";

import Link from 'next/link';
import { Globe, Server, ShieldCheck, HeartPulse, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const layers = [
  {
    number: '01',
    name: 'NHDB',
    role: 'Programme National',
    description: 'Vision & Cadre Strat\u00e9gique pour la transformation digitale de la sant\u00e9 nationale.',
    target: 'Gouvernement, Partenaires',
    icon: Globe,
    href: '/platform#nhdb',
    color: 'from-cyan-500/20 to-cyan-500/5',
  },
  {
    number: '02',
    name: 'SANUS',
    role: 'Architecture Op\u00e9rationnelle',
    description: 'Plateforme technique c\u0153ur : Event Backbone, microservices, int\u00e9grations FHIR.',
    target: '\u00c9quipes IT, D\u00e9veloppeurs',
    icon: Server,
    href: '/platform#sanus',
    color: 'from-blue-500/20 to-blue-500/5',
  },
  {
    number: '03',
    name: 'VeriCare',
    role: 'Couche de Confiance',
    description: 'Identit\u00e9 d\u00e9centralis\u00e9e, preuve cryptographique, conformit\u00e9 et consentement.',
    target: 'R\u00e9gulateurs, Citoyens',
    icon: ShieldCheck,
    href: '/blockchain',
    color: 'from-emerald-500/20 to-emerald-500/5',
  },
  {
    number: '04',
    name: 'VITALIS',
    role: '\u00c9cosyst\u00e8me de Services',
    description: 'Applications terrain : engagement patient, t\u00e9l\u00e9m\u00e9decine, urgences, pharmacie.',
    target: 'M\u00e9decins, Patients',
    icon: HeartPulse,
    href: '/platform#vitalis',
    color: 'from-purple-500/20 to-purple-500/5',
  },
];

const ArchitectureSection = () => {
  return (
    <section id="platform-overview" className="section-muted py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Architecture"
          title="Le Mod\u00e8le des"
          titleAccent="4 Couches"
          subtitle="Une s\u00e9paration claire entre vision politique, infrastructure technique, confiance et exp\u00e9rience utilisateur."
        />

        {/* Layered Diagram */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="space-y-4">
            {layers.map((layer, index) => (
              <Link
                key={layer.number}
                href={layer.href}
                className="platform-layer group block animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-5">
                  <div className="text-3xl lg:text-4xl font-bold text-gradient opacity-50 leading-none select-none w-12 text-center flex-shrink-0">
                    {layer.number}
                  </div>

                  <div className="w-11 h-11 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                    <layer.icon className="w-5 h-5 text-cyan-400" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3 mb-1">
                      <h3 className="text-lg font-bold text-gradient">{layer.name}</h3>
                      <span className="text-sm text-blue-200/40">{layer.role}</span>
                    </div>
                    <p className="text-blue-200/50 text-sm leading-relaxed">{layer.description}</p>
                  </div>

                  <div className="hidden sm:block badge text-xs flex-shrink-0">{layer.target}</div>

                  <ArrowRight className="w-4 h-4 text-blue-200/20 group-hover:text-cyan-400 transition-colors flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center animate-fade-in-up">
          <Link href="/platform" className="pill-btn pill-btn-primary inline-flex items-center gap-2">
            Explorer la Plateforme
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
