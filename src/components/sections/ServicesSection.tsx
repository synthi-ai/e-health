"use client";

import { useState } from 'react';
import {
  Stethoscope,
  ClipboardList,
  Siren,
  FlaskConical,
  Pill,
  ScanLine,
  Activity,
  Syringe,
  Microscope,
  Smartphone,
  Video,
  HeartPulse,
} from 'lucide-react';

const categories = [
  {
    id: 'soins',
    name: 'Soins',
    services: [
      { icon: Stethoscope, name: 'Encounter', description: 'Gestion des consultations et visites m\u00e9dicales' },
      { icon: ClipboardList, name: 'Care Plan', description: 'Plans de soins personnalis\u00e9s et suivi' },
      { icon: Siren, name: 'Emergency', description: 'Circuit urgences et orientation rapide' },
    ],
  },
  {
    id: 'diagnostic',
    name: 'Diagnostic',
    services: [
      { icon: FlaskConical, name: 'Laboratory', description: 'R\u00e9sultats de laboratoire et analyses' },
      { icon: Pill, name: 'Pharmacy', description: 'Prescriptions et dispensation m\u00e9dicaments' },
      { icon: ScanLine, name: 'Imaging', description: 'Imagerie m\u00e9dicale et comptes-rendus' },
    ],
  },
  {
    id: 'sante-publique',
    name: 'Sant\u00e9 Publique',
    services: [
      { icon: Activity, name: 'Surveillance', description: '\u00c9pid\u00e9miologie et alertes sanitaires' },
      { icon: Syringe, name: 'Vaccination', description: 'Carnet vaccinal num\u00e9rique national' },
      { icon: Microscope, name: 'Research', description: 'Donn\u00e9es anonymis\u00e9es pour la recherche' },
    ],
  },
  {
    id: 'citoyen',
    name: 'Citoyen (VITALIS)',
    services: [
      { icon: Smartphone, name: 'Patient Engagement', description: 'Portail patient et dossier personnel' },
      { icon: Video, name: 'Telemedicine', description: 'T\u00e9l\u00e9consultations s\u00e9curis\u00e9es' },
      { icon: HeartPulse, name: 'Wellness', description: 'Suivi sant\u00e9 pr\u00e9ventive et IoT' },
    ],
  },
];

const ServicesSection = () => {
  const [activeCategory, setActiveCategory] = useState('soins');
  const active = categories.find((c) => c.id === activeCategory) || categories[0];

  return (
    <section id="services" className="section-muted py-24 lg:py-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto animate-fade-in-up">
          <p className="eyebrow mb-4">Catalogue des Services</p>
          <h2 className="heading-display mb-6">
            Microservices par{' '}
            <span className="text-gradient">Domaine</span>
          </h2>
          <p className="text-lg text-blue-200/70 leading-relaxed">
            Chaque domaine m\u00e9tier est couvert par des microservices d\u00e9di\u00e9s,
            ind\u00e9pendamment d\u00e9ployables et scalables.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in-up">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-blue-200/50 hover:text-white hover:bg-white/[0.04] border border-transparent'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-fade-in-up">
          {active.services.map((service, index) => (
            <div
              key={`${active.id}-${index}`}
              className="card-glass-hover p-6 group"
            >
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                <service.icon className="w-5 h-5 text-cyan-400" />
              </div>
              <h4 className="font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {service.name}
              </h4>
              <p className="text-blue-200/50 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* All categories overview (mobile-friendly) */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in-up delay-200">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="text-center p-5 rounded-xl bg-white/[0.02] border border-white/[0.04]"
            >
              <div className="text-2xl font-bold text-gradient mb-1">{cat.services.length}</div>
              <div className="text-blue-200/50 text-sm">{cat.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
