'use client';

import { useTranslation } from '@/i18n/context';

const LogoMarquee = () => {
  const { t } = useTranslation();
  const logos = ['WHO', 'FHIR', 'HL7', 'Hyperledger', 'IHE', 'SNOMED CT', 'LOINC', 'DICOM'];

  return (
    <section className="py-12 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm text-gray-400 mb-8 uppercase tracking-wider font-medium">
          {t('trustedBy.title')}
        </p>
        <div className="overflow-hidden">
          <div className="marquee-track">
            {[...logos, ...logos].map((logo, i) => (
              <div key={i} className="flex items-center justify-center mx-10 flex-shrink-0">
                <div className="px-5 py-2.5 rounded-lg bg-white border border-gray-200 text-gray-500 font-semibold text-sm whitespace-nowrap">
                  {logo}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
