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
import CTABanner from '@/components/ui/CTABanner';

const audiences = [
  {
    icon: Building2,
    title: 'Gouvernements',
    description: 'Pilotage national de la sant\u00e9 digitale avec des indicateurs en temps r\u00e9el et une conformit\u00e9 r\u00e9glementaire int\u00e9gr\u00e9e.',
    bullets: [
      'Tableaux de bord nationaux en temps r\u00e9el',
      'Indicateurs ODD Sant\u00e9 automatis\u00e9s',
      'Conformit\u00e9 r\u00e9glementaire int\u00e9gr\u00e9e',
      'Rapports OMS standardis\u00e9s',
    ],
    cta: { label: 'Solutions Gouvernement', href: '/solutions/sante-publique' },
  },
  {
    icon: Hospital,
    title: 'H\u00f4pitaux & Cliniques',
    description: 'Dossier patient unifi\u00e9, interop\u00e9rabilit\u00e9 native et workflow clinique optimis\u00e9 pour am\u00e9liorer la qualit\u00e9 des soins.',
    bullets: [
      'Dossier patient unifi\u00e9 (FHIR)',
      'Interop\u00e9rabilit\u00e9 entre \u00e9tablissements',
      'Workflow clinique optimis\u00e9',
      'Int\u00e9gration syst\u00e8mes existants',
    ],
    cta: { label: 'Solutions Soins', href: '/solutions/soins' },
  },
  {
    icon: FlaskConical,
    title: 'Laboratoires',
    description: 'R\u00e9sultats int\u00e9gr\u00e9s en temps r\u00e9el, tra\u00e7abilit\u00e9 compl\u00e8te des \u00e9chantillons et int\u00e9gration FHIR native.',
    bullets: [
      'R\u00e9sultats en temps r\u00e9el',
      'Tra\u00e7abilit\u00e9 compl\u00e8te des \u00e9chantillons',
      'Int\u00e9gration FHIR native',
      'Alertes valeurs critiques automatiques',
    ],
    cta: { label: 'Solutions Diagnostic', href: '/solutions/diagnostic' },
  },
  {
    icon: User,
    title: 'Patients & Citoyens',
    description: 'Portail VITALIS pour un contr\u00f4le total sur les donn\u00e9es de sant\u00e9. Souverainet\u00e9, consentement dynamique et acc\u00e8s universel.',
    bullets: [
      'Portail VITALIS personnel',
      'Consentement dynamique granulaire',
      'Acc\u00e8s \u00e0 son dossier complet',
      'T\u00e9l\u00e9consultations s\u00e9curis\u00e9es',
    ],
    cta: { label: 'Solutions Citoyen', href: '/solutions/citoyen' },
  },
  {
    icon: Microscope,
    title: 'Chercheurs',
    description: 'Acc\u00e8s \u00e0 des donn\u00e9es anonymis\u00e9es certifi\u00e9es, analytics avanc\u00e9s et Data Lake s\u00e9curis\u00e9 pour la recherche m\u00e9dicale.',
    bullets: [
      'Donn\u00e9es anonymis\u00e9es certifi\u00e9es',
      'Data Lake analytique s\u00e9curis\u00e9',
      'Cohortes virtuelles',
      'Exports standardis\u00e9s (OMOP, i2b2)',
    ],
    cta: { label: 'Solutions Recherche', href: '/solutions/sante-publique' },
  },
  {
    icon: ShieldCheck,
    title: 'Assureurs',
    description: 'V\u00e9rification cryptographique des actes m\u00e9dicaux, facturation int\u00e9gr\u00e9e et d\u00e9tection de fraude automatique.',
    bullets: [
      'V\u00e9rification cryptographique des actes',
      'Facturation int\u00e9gr\u00e9e et transparente',
      'D\u00e9tection de fraude automatique',
      'Smart contracts de remboursement',
    ],
    cta: { label: 'En savoir plus', href: '/contact' },
  },
];

const WhoWeServeContent = () => {
  return (
    <>
      <section className="pt-32 pb-24 lg:pb-32 section-dark">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Qui nous servons"
            title="Au Service de Tout"
            titleAccent="l'\u00c9cosyst\u00e8me Sant\u00e9"
            subtitle="Notre plateforme s\u2019adresse \u00e0 l\u2019ensemble des acteurs du syst\u00e8me de sant\u00e9, du gouvernement au patient."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {audiences.map((audience, index) => (
              <div
                key={audience.title}
                className="card-glass-hover p-8 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
                  <audience.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {audience.title}
                </h3>
                <p className="text-blue-200/60 text-sm leading-relaxed mb-5">
                  {audience.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {audience.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm text-blue-200/50">
                      <div className="w-1 h-1 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <Link
                  href={audience.cta.href}
                  className="inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
                >
                  {audience.cta.label}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Rejoignez"
        titleAccent="l'\u00e9cosyst\u00e8me"
        subtitle="D\u00e9couvrez comment NHDB peut servir votre organisation."
      />
    </>
  );
};

export default WhoWeServeContent;
