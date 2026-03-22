"use client";

import { useState } from 'react';
import { BookOpen, FileText, Settings, Users, ChevronDown, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const icons = [FileText, Settings, BookOpen, Users];

const faqItems = [
  { question: 'What is NHDB?', answer: 'NHDB (National Health Digital Backbone) is a national program for digital health transformation. It defines the architecture, standards and governance of a sovereign digital health ecosystem.' },
  { question: 'What is the difference between NHDB, SANUS, VeriCare and VITALIS?', answer: 'NHDB is the national program (vision). SANUS is the technical architecture (Event Backbone). VeriCare is the trust layer (blockchain, SSI). VITALIS is the field application ecosystem for doctors and patients.' },
  { question: 'How to integrate existing systems?', answer: 'SANUS-Link provides FHIR R4/R5 and HL7 connectors for legacy system integration. The secure API Gateway exposes REST and GraphQL APIs. Typical integration time is days thanks to the API-first approach.' },
  { question: 'Is patient data secure?', answer: 'Yes. VeriCare uses a hybrid storage model: medical data is encrypted (AES-256) off-chain, while cryptographic proofs are anchored on-chain via Hyperledger Fabric. All communications are secured via mTLS.' },
  { question: 'What is patient sovereignty (SSI)?', answer: 'Self-Sovereign Identity (SSI) gives patients full control over their digital identity. Via Hyperledger Indy, each patient has a DID (Decentralized Identifier) and can grant or revoke data access granularly.' },
  { question: 'What is the platform capacity?', answer: 'SANUS handles 10,000+ transactions per second with sub-100ms latency and 99.99% availability. The event-driven architecture enables unlimited horizontal scalability.' },
];

const ResourcesContent = () => {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const resources = t('resources.items') as unknown as Array<{
    title: string;
    description: string;
  }>;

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
            eyebrow={t('resources.eyebrow')}
            title={t('resources.title')}
            subtitle={t('resources.subtitle')}
          />
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {resources?.map((r, i) => {
              const Icon = icons[i];
              return (
                <div key={i} className="card-glass-hover p-8 group animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors">
                    <Icon className="w-7 h-7 text-[#042aff]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{r.title}</h3>
                  <p className="text-gray-500 leading-relaxed mb-6">{r.description}</p>
                  <button className="inline-flex items-center gap-1.5 text-sm text-[#042aff] font-medium hover:underline">
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <button
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-gray-900 font-medium pr-4">{item.question}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-gray-500 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ResourcesContent;
