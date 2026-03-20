"use client";

import { Rocket, Building2, Globe, Sparkles } from 'lucide-react';

const phases = [
  {
    icon: Rocket,
    phase: 'Phase 1',
    duration: '6 mois',
    title: 'Fondations',
    items: [
      'VeriCare (identit\u00e9 SSI)',
      'SANUS-Core (Event Backbone)',
      '3 microservices pilotes',
    ],
  },
  {
    icon: Building2,
    phase: 'Phase 2',
    duration: '12 mois',
    title: 'Expansion clinique',
    items: [
      'Care Delivery + Lab + Pharma',
      '5 \u00e9tablissements pilotes',
      'SANUS-Link (int\u00e9grations FHIR)',
    ],
  },
  {
    icon: Globe,
    phase: 'Phase 3',
    duration: '18 mois',
    title: 'Couverture nationale',
    items: [
      'Sant\u00e9 Publique + Financement',
      'Urgences + VITALIS (portail citoyen)',
      'SANUS-Data (analytics)',
    ],
  },
  {
    icon: Sparkles,
    phase: 'Phase 4',
    duration: '24+ mois',
    title: 'Intelligence & Scale',
    items: [
      'D\u00e9ploiement national complet',
      'Recherche + donn\u00e9es anonymis\u00e9es',
      'IA m\u00e9dicale pr\u00e9dictive',
    ],
  },
];

const RoadmapSection = () => {
  return (
    <section id="roadmap" className="section-dark py-24 lg:py-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto animate-fade-in-up">
          <p className="eyebrow mb-4">Roadmap</p>
          <h2 className="heading-display mb-6">
            D\u00e9ploiement en{' '}
            <span className="text-gradient">4 Phases</span>
          </h2>
          <p className="text-lg text-blue-200/70 leading-relaxed">
            Une approche progressive : valider, \u00e9tendre, couvrir, optimiser.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Horizontal line (desktop only) */}
          <div className="hidden lg:block absolute top-[3.25rem] left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

          <div className="grid lg:grid-cols-4 gap-8">
            {phases.map((phase, index) => (
              <div
                key={index}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Dot connector (desktop) */}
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
  );
};

export default RoadmapSection;
