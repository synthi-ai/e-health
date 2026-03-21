"use client";

import Link from 'next/link';
import {
  Building2,
  Hospital,
  FlaskConical,
  User,
  Microscope,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const icons = [Building2, Hospital, FlaskConical, User, Microscope, ShieldCheck];

const WhoWeServePreview = () => {
  const { t } = useTranslation();

  const audiences = t('whoWeServe.audiences') as unknown as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow={t('whoWeServe.eyebrow')}
          title={t('whoWeServe.title')}
          subtitle={t('whoWeServe.subtitle')}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {audiences?.map((audience, index) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                className="card-glass-hover p-6 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <Icon className="w-5 h-5 text-[#042aff]" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-[#042aff] transition-colors">
                  {audience.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {audience.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center animate-fade-in-up">
          <Link href="/who-we-serve" className="btn-secondary inline-flex items-center gap-2">
            {t('whoWeServe.eyebrow')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhoWeServePreview;
