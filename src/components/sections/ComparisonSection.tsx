"use client";

import { X, Check } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const criteria = [
  { label: 'Patient Sovereignty', legacy: 'No', nhdb: 'Yes (SSI)' },
  { label: 'Interoperability', legacy: 'Difficult', nhdb: 'Native (FHIR R4/R5)' },
  { label: 'Traceability', legacy: 'Weak', nhdb: 'Total (Fabric)' },
  { label: 'Scalability', legacy: 'Limited', nhdb: 'Cloud-native event-driven' },
  { label: 'Fraud', legacy: 'Possible', nhdb: 'Cryptographically impossible' },
  { label: 'Consent', legacy: 'Paper / static', nhdb: 'Dynamic on-chain' },
  { label: 'Integration Time', legacy: 'Months', nhdb: 'Days (API-first)' },
];

const ComparisonSection = () => {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Why NHDB"
          title="Legacy vs Our Platform"
        />

        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-3 gap-4 p-5 border-b border-gray-100 bg-gray-50">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Criteria</div>
              <div className="text-sm font-semibold text-red-500 uppercase tracking-wider text-center">Legacy</div>
              <div className="text-sm font-semibold text-[#042aff] uppercase tracking-wider text-center">NHDB</div>
            </div>
            {criteria.map((row, index) => (
              <div
                key={index}
                className={`grid grid-cols-3 gap-4 p-5 items-center ${
                  index !== criteria.length - 1 ? 'border-b border-gray-100' : ''
                } hover:bg-gray-50 transition-colors`}
              >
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
      </div>
    </section>
  );
};

export default ComparisonSection;
