"use client";

import React from 'react';
import Link from 'next/link';
import { Building2, Hospital, FlaskConical, User, Microscope, ShieldCheck, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const icons = [Building2, Hospital, FlaskConical, User, Microscope, ShieldCheck];
const hrefs = ['/solutions/public-health', '/solutions/care', '/solutions/diagnostic', '/solutions/citizen', '/solutions/public-health', '/contact'];

const WhoWeServeContent: React.FC = () => {
  const { t } = useTranslation();

  const audiences = t('whoWeServe.audiences') as unknown as Array<{
    title: string;
    description: string;
    bullets: string[];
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
            eyebrow={t('whoWeServe.eyebrow')}
            title={t('whoWeServe.title')}
            subtitle={t('whoWeServe.subtitle')}
          />
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {audiences?.map((audience, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={index}
                  className="card-glass-hover p-8 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5 group-hover:bg-blue-100 transition-colors">
                    <Icon className="w-7 h-7 text-[#042aff]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{audience.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{audience.description}</p>
                  <ul className="space-y-2 mb-6">
                    {audience.bullets?.map((bullet, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 bg-[#042aff] rounded-full mt-1.5 flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <Link href={hrefs[index]} className="inline-flex items-center gap-1.5 text-sm text-[#042aff] hover:underline font-medium">
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhoWeServeContent;
