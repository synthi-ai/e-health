"use client";

import { Globe, Server, ShieldCheck, HeartPulse, Check } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const layerMeta = [
  { id: 'nhdb', icon: Globe, color: 'bg-blue-50 text-[#042aff]', techBadges: ['FHIR R4/R5', 'HL7', 'IHE', 'OpenHIE'] },
  { id: 'sanus', icon: Server, color: 'bg-indigo-50 text-indigo-600', techBadges: ['Kafka', 'NATS', 'FHIR', 'gRPC', 'GraphQL'] },
  { id: 'vericare', icon: ShieldCheck, color: 'bg-emerald-50 text-emerald-600', techBadges: ['Hyperledger Fabric', 'Indy', 'Ed25519', 'mTLS'] },
  { id: 'vitalis', icon: HeartPulse, color: 'bg-purple-50 text-purple-600', techBadges: ['React', 'Next.js', 'React Native', 'PWA'] },
];

const PlatformContent = () => {
  const { t } = useTranslation();

  const layers = t('platform.layers') as unknown as Array<{
    name: string;
    fullName: string;
    description: string;
    features: string[];
  }>;

  return (
    <>
      <section className="relative min-h-[800px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="https://www.datavant.com/wp-content/uploads/2025/12/Datavant-circles-animation-white-transcode.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-16 w-full">
          <SectionHeader
            eyebrow={t('platform.eyebrow')}
            title={t('platform.title')}
            subtitle={t('platform.subtitle')}
          />
        </div>
      </section>

      {layers?.map((layer, index) => {
        const meta = layerMeta[index];
        const Icon = meta.icon;
        return (
          <section
            key={meta.id}
            id={meta.id}
            className={`py-24 lg:py-28 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
          >
            <div className="max-w-5xl mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className="animate-fade-in-up">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-14 h-14 rounded-xl ${meta.color} flex items-center justify-center`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">{layer.name}</h2>
                      <p className="text-gray-400 text-sm">{layer.fullName}</p>
                    </div>
                  </div>
                  <p className="text-gray-500 leading-relaxed text-lg mb-8">{layer.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {meta.techBadges.map((badge) => (
                      <span key={badge} className="badge text-xs">{badge}</span>
                    ))}
                  </div>
                </div>

                <div className="animate-fade-in-up delay-200">
                  <div className="bg-white rounded-xl border border-gray-200 p-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Key Features</h3>
                    <ul className="space-y-4">
                      {layer.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-[#042aff]" />
                          </div>
                          <span className="text-gray-600 text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
};

export default PlatformContent;
