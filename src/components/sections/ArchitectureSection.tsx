"use client";

import Link from 'next/link';
import { Globe, Server, ShieldCheck, HeartPulse, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const ArchitectureSection = () => {
  const { t } = useTranslation();

  const layers = [
    { number: '01', name: 'NHDB', icon: Globe, href: '/platform#nhdb', color: 'bg-blue-50 text-[#042aff]' },
    { number: '02', name: 'SANUS', icon: Server, href: '/platform#sanus', color: 'bg-indigo-50 text-indigo-600' },
    { number: '03', name: 'VeriCare', icon: ShieldCheck, href: '/blockchain', color: 'bg-emerald-50 text-emerald-600' },
    { number: '04', name: 'VITALIS', icon: HeartPulse, href: '/platform#vitalis', color: 'bg-purple-50 text-purple-600' },
  ];

  const platformLayers = t('platform.layers') as unknown as Array<{
    name: string;
    fullName: string;
    description: string;
    features: string[];
  }>;

  return (
    <section id="platform-overview" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow={t('platform.eyebrow')}
          title={t('platform.title')}
          subtitle={t('platform.subtitle')}
        />

        <div className="max-w-4xl mx-auto space-y-4">
          {layers.map((layer, index) => {
            const data = platformLayers[index];
            return (
              <Link
                key={layer.number}
                href={layer.href}
                className="platform-layer group block animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-5">
                  <div className="text-3xl font-bold text-gray-200 w-10 text-center flex-shrink-0">
                    {layer.number}
                  </div>
                  <div className={`w-11 h-11 rounded-lg ${layer.color} flex items-center justify-center flex-shrink-0`}>
                    <layer.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3 mb-1">
                      <h3 className="text-lg font-bold text-gray-900">{data?.name || layer.name}</h3>
                      <span className="text-sm text-gray-400">{data?.fullName}</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{data?.description}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#042aff] transition-colors flex-shrink-0" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12 animate-fade-in-up">
          <Link href="/platform" className="btn-primary inline-flex items-center gap-2">
            {t('nav.platform')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
