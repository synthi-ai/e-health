"use client";

import { X, Check } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const criteria = [
  {
    label: 'Souverainet\u00e9 patient',
    legacy: 'Non',
    nhdb: 'Oui (SSI)',
  },
  {
    label: 'Interop\u00e9rabilit\u00e9',
    legacy: 'Difficile',
    nhdb: 'Native (FHIR R4/R5)',
  },
  {
    label: 'Tra\u00e7abilit\u00e9',
    legacy: 'Faible',
    nhdb: 'Totale (Fabric)',
  },
  {
    label: 'Scalabilit\u00e9',
    legacy: 'Limit\u00e9e',
    nhdb: 'Cloud-native event-driven',
  },
  {
    label: 'Fraude',
    legacy: 'Possible',
    nhdb: 'Cryptographiquement impossible',
  },
  {
    label: 'Consentement',
    legacy: 'Papier / statique',
    nhdb: 'Dynamique on-chain',
  },
  {
    label: 'Temps d\u2019int\u00e9gration',
    legacy: 'Mois',
    nhdb: 'Jours (API-first)',
  },
];

const ComparisonSection = () => {
  return (
    <section id="comparison" className="section-muted py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Pourquoi NHDB"
          title="SI Legacy vs"
          titleAccent="Notre Plateforme"
          subtitle="Comparaison directe entre les syst\u00e8mes d\u2019information sant\u00e9 traditionnels et l\u2019architecture NHDB."
        />

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <div className="card-glass overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-3 gap-4 p-6 border-b border-white/[0.06]">
              <div className="text-sm font-semibold text-blue-200/50 uppercase tracking-wider">
                Crit\u00e8re
              </div>
              <div className="text-sm font-semibold text-red-400/70 uppercase tracking-wider text-center">
                Legacy
              </div>
              <div className="text-sm font-semibold text-cyan-400 uppercase tracking-wider text-center">
                NHDB
              </div>
            </div>

            {/* Table Rows */}
            {criteria.map((row, index) => (
              <div
                key={index}
                className={`grid grid-cols-3 gap-4 p-5 items-center ${
                  index !== criteria.length - 1 ? 'border-b border-white/[0.04]' : ''
                } hover:bg-white/[0.02] transition-colors`}
              >
                <div className="text-sm text-white font-medium">
                  {row.label}
                </div>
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
  );
};

export default ComparisonSection;
