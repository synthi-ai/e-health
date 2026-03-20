"use client";

import Link from 'next/link';
import {
  Stethoscope,
  FlaskConical,
  Activity,
  Smartphone,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/ui/CTABanner';

const domains = [
  {
    icon: Stethoscope,
    title: 'Soins',
    slug: 'soins',
    description: 'Gestion compl\u00e8te des consultations, plans de soins personnalis\u00e9s et circuit urgences. Trois microservices d\u00e9di\u00e9s pour une prise en charge optimale.',
    services: ['Encounter', 'Care Plan', 'Emergency'],
  },
  {
    icon: FlaskConical,
    title: 'Diagnostic',
    slug: 'diagnostic',
    description: 'Int\u00e9gration native des r\u00e9sultats laboratoire, gestion des prescriptions pharmaceutiques et imagerie m\u00e9dicale num\u00e9rique.',
    services: ['Laboratory', 'Pharmacy', 'Imaging'],
  },
  {
    icon: Activity,
    title: 'Sant\u00e9 Publique',
    slug: 'sante-publique',
    description: 'Surveillance \u00e9pid\u00e9miologique en temps r\u00e9el, carnet vaccinal num\u00e9rique national et donn\u00e9es anonymis\u00e9es pour la recherche.',
    services: ['Surveillance', 'Vaccination', 'Research'],
  },
  {
    icon: Smartphone,
    title: 'Citoyen (VITALIS)',
    slug: 'citoyen',
    description: 'Portail patient souverain, t\u00e9l\u00e9consultations s\u00e9curis\u00e9es et suivi sant\u00e9 pr\u00e9ventive avec int\u00e9gration IoT.',
    services: ['Patient Engagement', 'Telemedicine', 'Wellness'],
  },
];

const SolutionsOverview = () => {
  return (
    <>
      <section className="pt-32 pb-24 lg:pb-32 section-dark">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Solutions"
            title="Solutions par"
            titleAccent="Domaine M\u00e9tier"
            subtitle="Chaque domaine est couvert par des microservices d\u00e9di\u00e9s, ind\u00e9pendamment d\u00e9ployables et scalables via l\u2019architecture SANUS."
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {domains.map((domain, index) => (
              <Link
                key={domain.slug}
                href={`/solutions/${domain.slug}`}
                className="card-glass-hover p-8 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                    <domain.icon className="w-7 h-7 text-cyan-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {domain.title}
                    </h3>
                    <p className="text-blue-200/60 text-sm leading-relaxed mb-4">
                      {domain.description}
                    </p>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl font-bold text-gradient">{domain.services.length}</span>
                      <span className="text-sm text-blue-200/40">microservices</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {domain.services.map((service) => (
                        <span key={service} className="text-xs px-2 py-1 rounded bg-white/[0.04] text-blue-200/50">
                          {service}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm text-cyan-400 font-medium">
                      Explorer
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Besoin d\u2019une solution"
        titleAccent="sur mesure ?"
        subtitle="Nos experts peuvent adapter chaque domaine \u00e0 vos besoins sp\u00e9cifiques."
      />
    </>
  );
};

export default SolutionsOverview;
