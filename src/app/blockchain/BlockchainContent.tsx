"use client";

import { Fingerprint, FileSignature, HandHelping, Shield } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const trustPillars = [
  { icon: Fingerprint, title: 'Identity (SSI)', description: 'Decentralized Identifiers (DIDs) for patients, practitioners and facilities. Verifiable Credentials issued and verified without a central authority.' },
  { icon: HandHelping, title: 'Consent', description: 'Dynamic patient consent management via Hyperledger Fabric smart contracts. Real-time granular revocation.' },
  { icon: FileSignature, title: 'Proof of Act', description: 'Each medical observation is Ed25519-signed by the practitioner and anchored on-chain. Irrefutable proof.' },
];

const storageModel = [
  { layer: 'On-chain', what: 'Cryptographic anchoring (hash)', examples: 'Proof of existence, consent, revocation', color: 'text-[#042aff]', bg: 'bg-blue-50 border-blue-200' },
  { layer: 'Off-chain', what: 'Encrypted medical data', examples: 'FHIR observations, imaging, reports', color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-200' },
  { layer: 'Event Store', what: 'Canonical events (append-only)', examples: 'Complete history, audit trail, replay', color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
];

const trustBadges = ['AES-256', 'TLS 1.3', 'Zero-Knowledge Proofs', 'FHIR R4/R5', 'mTLS', 'Ed25519', 'DID:Indy', 'PBFT Consensus'];

const canonicalEvent = `{
  "eventType": "ObservationRecorded",
  "issuerDID": "did:indy:medecin-id",
  "subjectDID": "did:indy:patient-id",
  "payload": {
    "type": "BloodPressure",
    "value": "120/80",
    "unit": "mmHg"
  },
  "signature": "Ed25519:base64-proof...",
  "blockchainAnchor": "fabric-tx-hash"
}`;

const BlockchainContent = () => {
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
            eyebrow={t('blockchain.eyebrow')}
            title={t('blockchain.title')}
            subtitle={t('blockchain.subtitle')}
          />
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {trustPillars.map((pillar, index) => (
              <div key={index} className="card-glass-hover p-8 group animate-fade-in-up" style={{ animationDelay: `${index * 0.12}s` }}>
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors">
                  <pillar.icon className="w-6 h-6 text-[#042aff]" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{pillar.title}</h3>
                <p className="text-gray-500 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hybrid Storage */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader title="Hybrid Storage" subtitle="Strict separation between proof, data and history." />

          <div className="space-y-4 mb-16 animate-fade-in-up">
            {storageModel.map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className={`px-4 py-2 rounded-lg border font-semibold text-sm ${item.bg} ${item.color} whitespace-nowrap`}>
                  {item.layer}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">{item.what}</p>
                  <p className="text-gray-500 text-sm">{item.examples}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Code Block */}
          <div className="animate-fade-in-up">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Canonical Event</h3>
            <div className="code-block">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-gray-400 font-mono">canonical-event.json</span>
              </div>
              <pre className="text-sm leading-relaxed overflow-x-auto">
                <code className="text-gray-700">
                  {canonicalEvent.split('\n').map((line, i) => (
                    <span key={i} className="block">
                      <span className="text-gray-300 select-none mr-4 inline-block w-5 text-right">{i + 1}</span>
                      {line.includes('"') && line.includes(':')
                        ? <>
                            <span className="text-[#042aff]">{line.split(':')[0]}</span>
                            <span className="text-gray-400">:</span>
                            <span className="text-emerald-600">{line.split(':').slice(1).join(':')}</span>
                          </>
                        : <span className="text-gray-500">{line}</span>
                      }
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in-up">
            {trustBadges.map((badge) => (
              <div key={badge} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200">
                <Shield className="w-3.5 h-3.5 text-[#042aff]" />
                <span className="text-sm text-gray-600 font-medium">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlockchainContent;
