"use client";

import Link from 'next/link';
import {
  Stethoscope,
  FlaskConical,
  Activity,
  Smartphone,
  Siren,
  Microscope,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const solutions = [
  {
    icon: Stethoscope,
    title: 'Soins',
    description: 'Gestion des consultations, plans de soins personnalis\u00e9s et circuit urgences.',
    href: '/solutions/soins',
  },
  {
    icon: FlaskConical,
    title: 'Diagnostic',
    description: 'R\u00e9sultats laboratoire, prescriptions pharmaceutiques et imagerie m\u00e9dicale.',
    href: '/solutions/diagnostic',
  },
  {
    icon: Activity,
    title: 'Sant\u00e9 Publique',
    description: '\u00c9pid\u00e9miologie, carnet vaccinal num\u00e9rique et recherche m\u00e9dicale.',
    href: '/solutions/sante-publique',
  },
  {
    icon: Smartphone,
    title: 'Citoyen',
    description: 'Portail patient VITALIS, t\u00e9l\u00e9consultations et suivi sant\u00e9 pr\u00e9ventive.',
    href: '/solutions/citoyen',
  },
  {
    icon: Siren,
    title: 'Urgences',
    description: 'Circuit urgences optimis\u00e9, orientation rapide et coordination interservices.',
    href: '/solutions/soins',
  },
  {
    icon: Microscope,
    title: 'Recherche',
    description: 'Donn\u00e9es anonymis\u00e9es, analytics avanc\u00e9s et Data Lake pour la recherche.',
    href: '/solutions/sante-publique',
  },
];

const SolutionsGridSection = () => {
  return (
    <section className="section-muted py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Solutions"
          title="Solutions par"
          titleAccent="Domaine"
          subtitle="Chaque domaine m\u00e9tier est couvert par des microservices d\u00e9di\u00e9s, ind\u00e9pendamment d\u00e9ployables et scalables."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {solutions.map((solution, index) => (
            <Link
              key={solution.title}
              href={solution.href}
              className="feature-card-lg group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
                <solution.icon className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {solution.title}
              </h3>
              <p className="text-blue-200/60 text-sm leading-relaxed mb-4">
                {solution.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm text-cyan-400 font-medium">
                En savoir plus
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsGridSection;
