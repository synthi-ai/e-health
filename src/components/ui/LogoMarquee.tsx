'use client';

import { Shield } from 'lucide-react';

const partners = [
  'WHO', 'FHIR HL7', 'Hyperledger', 'HL7 International',
  'Minist\u00e8re Sant\u00e9', 'OMS Afrique', 'SMART on FHIR', 'IHE',
  'WHO', 'FHIR HL7', 'Hyperledger', 'HL7 International',
  'Minist\u00e8re Sant\u00e9', 'OMS Afrique', 'SMART on FHIR', 'IHE',
];

const LogoMarquee = () => {
  return (
    <section className="py-12 border-y border-white/[0.04] overflow-hidden">
      <div className="container mx-auto px-6 mb-6">
        <p className="text-center text-sm text-blue-200/40 uppercase tracking-wider font-medium">
          Standards & Partenaires de Confiance
        </p>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#060b18] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#060b18] to-transparent z-10" />
        <div className="marquee-track">
          {partners.map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-8 py-3 mx-2 rounded-full bg-white/[0.03] border border-white/[0.06] whitespace-nowrap flex-shrink-0"
            >
              <Shield className="w-4 h-4 text-cyan-400/60" />
              <span className="text-sm text-blue-200/50 font-medium">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
