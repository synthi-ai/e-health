"use client";

import Link from 'next/link';
import {
  Stethoscope, ClipboardList, Siren,
  FlaskConical, Pill, ScanLine,
  Activity, Syringe, Microscope,
  Smartphone, Video, HeartPulse,
  Check, ArrowLeft, LucideIcon,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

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
  care: {
    eyebrow: 'Solutions — Care',
    title: 'Clinical',
    titleAccent: 'Care Delivery',
    subtitle: 'Three dedicated microservices for optimal patient care, from consultation to emergency.',
    services: [
      { icon: Stethoscope, name: 'Encounter', description: 'Complete consultation and visit management. Unified patient record, clinical notes and prescriptions.', features: ['FHIR patient record', 'Structured clinical notes', 'Electronic prescriptions', 'Visit history'] },
      { icon: ClipboardList, name: 'Care Plan', description: 'Personalized care plans with goal tracking, reminders and multi-practitioner coordination.', features: ['Personalized plans', 'Goal tracking', 'Automatic reminders', 'Team coordination'] },
      { icon: Siren, name: 'Emergency', description: 'Optimized emergency circuit with triage, rapid orientation and inter-service coordination.', features: ['Smart triage', 'Rapid orientation', 'Real-time alerts', 'Inter-service coordination'] },
    ],
    stats: [{ value: '< 30s', label: 'Triage time' }, { value: '100%', label: 'Traceability' }, { value: '24/7', label: 'Availability' }, { value: 'FHIR R4', label: 'Standard' }],
  },
  diagnostic: {
    eyebrow: 'Solutions — Diagnostic',
    title: 'Diagnostic',
    titleAccent: 'Solutions',
    subtitle: 'Native integration of laboratories, pharmacies and imaging centers in a unified workflow.',
    services: [
      { icon: FlaskConical, name: 'Laboratory', description: 'Real-time integrated lab results with complete traceability and automatic alerts.', features: ['Real-time results', 'Reference values', 'Critical alerts', 'Sample traceability'] },
      { icon: Pill, name: 'Pharmacy', description: 'Prescription management, medication dispensing and drug interaction verification.', features: ['e-Prescriptions', 'Drug interactions', 'Tracked dispensing', 'Stock management'] },
      { icon: ScanLine, name: 'Imaging', description: 'Digital medical imaging with structured reports and secure sharing.', features: ['DICOM integrated', 'Structured reports', 'Secure sharing', 'Cloud archiving'] },
    ],
    stats: [{ value: '< 2h', label: 'Lab results' }, { value: '0', label: 'Dispensing errors' }, { value: 'DICOM', label: 'Imaging standard' }, { value: 'HL7', label: 'Integration' }],
  },
  'public-health': {
    eyebrow: 'Solutions — Public Health',
    title: 'Public',
    titleAccent: 'Health',
    subtitle: 'Real-time epidemiological surveillance, national vaccination and medical research at country scale.',
    services: [
      { icon: Activity, name: 'Surveillance', description: 'Real-time epidemiology with health alerts and national dashboards.', features: ['Health alerts', 'National dashboards', 'Early detection', 'WHO reports'] },
      { icon: Syringe, name: 'Vaccination', description: 'National digital vaccination record with batch traceability and automatic reminders.', features: ['Digital record', 'Batch traceability', 'Automatic reminders', 'National statistics'] },
      { icon: Microscope, name: 'Research', description: 'Anonymized data for medical research with secure analytical Data Lake.', features: ['Certified anonymization', 'Analytical Data Lake', 'Virtual cohorts', 'Standardized export'] },
    ],
    stats: [{ value: '< 1h', label: 'Epidemic detection' }, { value: '100%', label: 'Vaccination coverage' }, { value: 'GDPR', label: 'Compliance' }, { value: 'ML/AI', label: 'Analytics' }],
  },
  citizen: {
    eyebrow: 'Solutions — Citizen',
    title: 'Citizen Portal',
    titleAccent: 'VITALIS',
    subtitle: 'The citizen at the heart of the system: data sovereignty, teleconsultations and personalized health monitoring.',
    services: [
      { icon: Smartphone, name: 'Patient Portal', description: 'Sovereign patient portal with personal record, dynamic consent and complete history.', features: ['Personal record', 'Dynamic consent', 'Complete history', 'Notifications'] },
      { icon: Video, name: 'Telemedicine', description: 'Secure teleconsultations with end-to-end encryption and record integration.', features: ['Secure HD video', 'E2E encryption', 'Digital prescriptions', 'Post-consultation follow-up'] },
      { icon: HeartPulse, name: 'Wellness', description: 'Preventive health monitoring with IoT integration, personalized goals and coaching.', features: ['IoT integration', 'Personalized goals', 'Health coaching', 'Preventive alerts'] },
    ],
    stats: [{ value: 'SSI', label: 'Sovereign identity' }, { value: 'E2E', label: 'Encryption' }, { value: '24/7', label: 'Telemedicine' }, { value: 'IoT', label: 'Connected' }],
  },
};

const SolutionDetail = ({ slug }: { slug: string }) => {
  const solution = solutions[slug];
  if (!solution) return null;

  return (
    <>
      <section className="relative min-h-[800px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="https://www.datavant.com/wp-content/uploads/2025/12/Datavant-circles-animation-white-transcode.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-16 w-full">
          <Link href="/solutions" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#042aff] transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            All solutions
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

      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {solution.services.map((service, index) => (
              <div key={service.name} className="card-glass-hover p-8 group animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors">
                  <service.icon className="w-7 h-7 text-[#042aff]" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-500">
                      <Check className="w-3.5 h-3.5 text-[#042aff] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {solution.stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-[#042aff] mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default SolutionDetail;
