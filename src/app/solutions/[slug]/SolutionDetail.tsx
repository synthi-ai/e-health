"use client";

import Link from 'next/link';
import {
  Stethoscope, ClipboardList, Siren,
  FlaskConical, Pill, ScanLine,
  Activity, Syringe, Microscope,
  Smartphone, Video, HeartPulse,
  Check, ArrowLeft, Zap, Shield, Clock,
  LucideIcon,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/ui/CTABanner';

interface Service {
  icon: LucideIcon;
  name: string;
  description: string;
  features: string[];
}

interface SolutionConfig {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  services: Service[];
  stats: { value: string; label: string }[];
}

const solutions: Record<string, SolutionConfig> = {
  soins: {
    eyebrow: 'Solutions \u2014 Soins',
    title: 'Gestion des',
    titleAccent: 'Soins Cliniques',
    subtitle: 'Trois microservices d\u00e9di\u00e9s pour une prise en charge optimale des patients, de la consultation \u00e0 l\u2019urgence.',
    services: [
      {
        icon: Stethoscope,
        name: 'Encounter',
        description: 'Gestion compl\u00e8te des consultations et visites m\u00e9dicales. Dossier patient unifi\u00e9, notes cliniques et prescriptions.',
        features: ['Dossier patient FHIR', 'Notes cliniques structur\u00e9es', 'Prescriptions \u00e9lectroniques', 'Historique des visites'],
      },
      {
        icon: ClipboardList,
        name: 'Care Plan',
        description: 'Plans de soins personnalis\u00e9s avec suivi des objectifs, rappels et coordination multi-praticiens.',
        features: ['Plans personnalis\u00e9s', 'Suivi des objectifs', 'Rappels automatiques', 'Coordination \u00e9quipe'],
      },
      {
        icon: Siren,
        name: 'Emergency',
        description: 'Circuit urgences optimis\u00e9 avec triage, orientation rapide et coordination interservices.',
        features: ['Triage intelligent', 'Orientation rapide', 'Alertes temps r\u00e9el', 'Coordination inter-services'],
      },
    ],
    stats: [
      { value: '< 30s', label: 'Temps de triage' },
      { value: '100%', label: 'Tra\u00e7abilit\u00e9' },
      { value: '24/7', label: 'Disponibilit\u00e9' },
      { value: 'FHIR R4', label: 'Standard' },
    ],
  },
  diagnostic: {
    eyebrow: 'Solutions \u2014 Diagnostic',
    title: 'Solutions',
    titleAccent: 'Diagnostiques',
    subtitle: 'Int\u00e9gration native des laboratoires, pharmacies et centres d\u2019imagerie dans un workflow unifi\u00e9.',
    services: [
      {
        icon: FlaskConical,
        name: 'Laboratory',
        description: 'R\u00e9sultats de laboratoire int\u00e9gr\u00e9s en temps r\u00e9el avec tra\u00e7abilit\u00e9 compl\u00e8te et alertes automatiques.',
        features: ['R\u00e9sultats temps r\u00e9el', 'Valeurs de r\u00e9f\u00e9rence', 'Alertes critiques', 'Tra\u00e7abilit\u00e9 \u00e9chantillons'],
      },
      {
        icon: Pill,
        name: 'Pharmacy',
        description: 'Gestion des prescriptions, dispensation m\u00e9dicaments et v\u00e9rification des interactions.',
        features: ['e-Prescriptions', 'Interactions m\u00e9dicamenteuses', 'Dispensation track\u00e9e', 'Stock management'],
      },
      {
        icon: ScanLine,
        name: 'Imaging',
        description: 'Imagerie m\u00e9dicale num\u00e9rique avec comptes-rendus structur\u00e9s et partage s\u00e9curis\u00e9.',
        features: ['DICOM int\u00e9gr\u00e9', 'Comptes-rendus structur\u00e9s', 'Partage s\u00e9curis\u00e9', 'Archivage cloud'],
      },
    ],
    stats: [
      { value: '< 2h', label: 'R\u00e9sultats labo' },
      { value: '0', label: 'Erreurs dispensation' },
      { value: 'DICOM', label: 'Standard imagerie' },
      { value: 'HL7', label: 'Int\u00e9gration' },
    ],
  },
  'sante-publique': {
    eyebrow: 'Solutions \u2014 Sant\u00e9 Publique',
    title: 'Sant\u00e9',
    titleAccent: 'Publique',
    subtitle: 'Surveillance \u00e9pid\u00e9miologique, vaccination nationale et recherche m\u00e9dicale \u00e0 l\u2019\u00e9chelle du pays.',
    services: [
      {
        icon: Activity,
        name: 'Surveillance',
        description: '\u00c9pid\u00e9miologie en temps r\u00e9el avec alertes sanitaires et tableaux de bord nationaux.',
        features: ['Alertes sanitaires', 'Dashboards nationaux', 'D\u00e9tection pr\u00e9coce', 'Rapports OMS'],
      },
      {
        icon: Syringe,
        name: 'Vaccination',
        description: 'Carnet vaccinal num\u00e9rique national avec tra\u00e7abilit\u00e9 des lots et rappels automatiques.',
        features: ['Carnet num\u00e9rique', 'Tra\u00e7abilit\u00e9 lots', 'Rappels automatiques', 'Statistiques nationales'],
      },
      {
        icon: Microscope,
        name: 'Research',
        description: 'Donn\u00e9es anonymis\u00e9es pour la recherche m\u00e9dicale avec Data Lake analytique s\u00e9curis\u00e9.',
        features: ['Anonymisation certifi\u00e9e', 'Data Lake analytique', 'Cohortes virtuelles', 'Export standardis\u00e9'],
      },
    ],
    stats: [
      { value: '< 1h', label: 'D\u00e9tection \u00e9pid\u00e9mie' },
      { value: '100%', label: 'Couverture vaccinale' },
      { value: 'RGPD', label: 'Conformit\u00e9' },
      { value: 'ML/AI', label: 'Analytics' },
    ],
  },
  citoyen: {
    eyebrow: 'Solutions \u2014 Citoyen',
    title: 'Portail',
    titleAccent: 'Citoyen VITALIS',
    subtitle: 'Le citoyen au c\u0153ur du syst\u00e8me : souverainet\u00e9 des donn\u00e9es, t\u00e9l\u00e9consultations et suivi sant\u00e9 personnalis\u00e9.',
    services: [
      {
        icon: Smartphone,
        name: 'Patient Engagement',
        description: 'Portail patient souverain avec dossier personnel, consentement dynamique et historique complet.',
        features: ['Dossier personnel', 'Consentement dynamique', 'Historique complet', 'Notifications'],
      },
      {
        icon: Video,
        name: 'Telemedicine',
        description: 'T\u00e9l\u00e9consultations s\u00e9curis\u00e9es avec chiffrement bout en bout et int\u00e9gration dossier.',
        features: ['Vid\u00e9o HD s\u00e9curis\u00e9e', 'Chiffrement E2E', 'Ordonnances num\u00e9riques', 'Suivi post-consultation'],
      },
      {
        icon: HeartPulse,
        name: 'Wellness',
        description: 'Suivi sant\u00e9 pr\u00e9ventive avec int\u00e9gration IoT, objectifs personnalis\u00e9s et coaching.',
        features: ['Int\u00e9gration IoT', 'Objectifs personnalis\u00e9s', 'Coaching sant\u00e9', 'Alertes pr\u00e9ventives'],
      },
    ],
    stats: [
      { value: 'SSI', label: 'Identit\u00e9 souveraine' },
      { value: 'E2E', label: 'Chiffrement' },
      { value: '24/7', label: 'T\u00e9l\u00e9m\u00e9decine' },
      { value: 'IoT', label: 'Connect\u00e9' },
    ],
  },
};

const SolutionDetail = ({ slug }: { slug: string }) => {
  const solution = solutions[slug];
  if (!solution) return null;

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 section-dark">
        <div className="container mx-auto px-6">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm text-blue-200/50 hover:text-cyan-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Toutes les solutions
          </Link>
          <SectionHeader
            eyebrow={solution.eyebrow}
            title={solution.title}
            titleAccent={solution.titleAccent}
            subtitle={solution.subtitle}
            centered={false}
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-muted py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {solution.services.map((service, index) => (
              <div
                key={service.name}
                className="card-glass-hover p-8 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
                  <service.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.name}
                </h3>
                <p className="text-blue-200/60 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-blue-200/50">
                      <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-6">
          <div className="card-glass p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {solution.stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Int\u00e9ress\u00e9 par cette"
        titleAccent="solution ?"
        subtitle="Contactez notre \u00e9quipe pour une d\u00e9monstration personnalis\u00e9e."
      />
    </>
  );
};

export default SolutionDetail;
