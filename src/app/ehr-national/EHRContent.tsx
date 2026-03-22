"use client";

import { Server, Link2, Database, Check, X } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const fhirFeatures = [
  { icon: Server, name: 'FHIR Server', description: 'Complete FHIR R4/R5 server with support for Patient, Observation, Encounter, MedicationRequest and more.' },
  { icon: Link2, name: 'HL7 Connectors', description: 'Bidirectional adapters to integrate existing HL7 v2/v3 legacy systems without modification.' },
  { icon: Database, name: 'Analytical Data Lake', description: 'Distributed storage with append-only Event Store, FHIR Server and Data Lake for real-time analytics.' },
];

const criteria = [
  { label: 'Patient Sovereignty', legacy: 'No', nhdb: 'Yes (SSI)' },
  { label: 'Interoperability', legacy: 'Difficult', nhdb: 'Native (FHIR R4/R5)' },
  { label: 'Traceability', legacy: 'Weak', nhdb: 'Total (Fabric)' },
  { label: 'Scalability', legacy: 'Limited', nhdb: 'Cloud-native event-driven' },
  { label: 'Fraud', legacy: 'Possible', nhdb: 'Cryptographically impossible' },
];

const EHRContent = () => {
  const { t } = useTranslation();

  return (
    <>
      <section className="relative min-h-[800px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="https://www.datavant.com/wp-content/uploads/2025/12/Datavant-circles-animation-white-transcode.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
          <SectionHeader
            eyebrow={t('ehr.eyebrow')}
            title={t('ehr.title')}
            subtitle={t('ehr.subtitle')}
          />
        </div>
      </section>

      {/* FHIR Integration */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader title="Native FHIR Integration" subtitle="SANUS-Link provides a complete integration layer to connect all healthcare systems." />
          <div className="grid md:grid-cols-3 gap-8">
            {fhirFeatures.map((f, i) => (
              <div key={f.name} className="card-glass-hover p-8 group animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors">
                  <f.icon className="w-6 h-6 text-[#042aff]" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{f.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EHR Features from i18n */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader eyebrow="Features" title="Core EHR Capabilities" />
          <div className="grid md:grid-cols-2 gap-8">
            {(t('ehr.features') as unknown as Array<{ title: string; description: string }>)?.map((f, i) => (
              <div key={i} className="card-glass-hover p-8 animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader title="Legacy vs NHDB" />
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-fade-in-up">
            <div className="grid grid-cols-3 gap-4 p-5 border-b border-gray-100 bg-gray-50">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Criteria</div>
              <div className="text-sm font-semibold text-red-500 uppercase tracking-wider text-center">Legacy</div>
              <div className="text-sm font-semibold text-[#042aff] uppercase tracking-wider text-center">NHDB</div>
            </div>
            {criteria.map((row, i) => (
              <div key={i} className={`grid grid-cols-3 gap-4 p-4 items-center ${i !== criteria.length - 1 ? 'border-b border-gray-100' : ''} hover:bg-gray-50 transition-colors`}>
                <div className="text-sm text-gray-900 font-medium">{row.label}</div>
                <div className="flex items-center justify-center gap-2">
                  <X className="w-4 h-4 text-red-400" />
                  <span className="text-sm text-red-400">{row.legacy}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">{row.nhdb}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default EHRContent;
