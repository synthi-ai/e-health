"use client";

import Link from 'next/link';
import {
  Building2,
  Hospital,
  FlaskConical,
  User,
  Microscope,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const audiences = [
  {
    icon: Building2,
    title: 'Gouvernements',
    description: 'Pilotage national, indicateurs de sant\u00e9 et conformit\u00e9 r\u00e9glementaire.',
  },
  {
    icon: Hospital,
    title: 'H\u00f4pitaux & Cliniques',
    description: 'Dossier patient unifi\u00e9, interop\u00e9rabilit\u00e9 et workflow clinique.',
  },
  {
    icon: FlaskConical,
    title: 'Laboratoires',
    description: 'R\u00e9sultats int\u00e9gr\u00e9s, tra\u00e7abilit\u00e9 et int\u00e9gration FHIR native.',
  },
  {
    icon: User,
    title: 'Patients & Citoyens',
    description: 'Portail VITALIS, souverainet\u00e9 des donn\u00e9es et consentement dynamique.',
  },
  {
    icon: Microscope,
    title: 'Chercheurs',
    description: 'Donn\u00e9es anonymis\u00e9es, analytics avanc\u00e9s et acc\u00e8s Data Lake.',
  },
  {
    icon: ShieldCheck,
    title: 'Assureurs',
    description: 'V\u00e9rification des actes, facturation int\u00e9gr\u00e9e et anti-fraude.',
  },
];

const WhoWeServePreview = () => {
  return (
    <section className="section-dark py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Qui nous servons"
          title="Au Service de Tout"
          titleAccent="l'\u00c9cosyst\u00e8me Sant\u00e9"
          subtitle="Notre plateforme s'adresse \u00e0 l'ensemble des acteurs du syst\u00e8me de sant\u00e9, du gouvernement au patient."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {audiences.map((audience, index) => (
            <div
              key={audience.title}
              className="card-glass-hover p-6 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                <audience.icon className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {audience.title}
              </h3>
              <p className="text-blue-200/50 text-sm leading-relaxed">
                {audience.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center animate-fade-in-up">
          <Link
            href="/who-we-serve"
            className="pill-btn pill-btn-secondary inline-flex items-center gap-2"
          >
            D\u00e9couvrir tous les segments
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhoWeServePreview;
