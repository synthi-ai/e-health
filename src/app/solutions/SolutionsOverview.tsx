"use client";

import Link from 'next/link';
import { Stethoscope, FlaskConical, Activity, Smartphone, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const icons = [Stethoscope, FlaskConical, Activity, Smartphone];
const slugs = ['care', 'diagnostic', 'public-health', 'citizen'];
const images = [
  'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
];

const SolutionsOverview = () => {
  const { t } = useTranslation();

  const domains = t('solutions.domains') as unknown as Array<{
    name: string;
    description: string;
    serviceCount: string;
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
            eyebrow={t('solutions.eyebrow')}
            title={t('solutions.title')}
            subtitle={t('solutions.subtitle')}
          />
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {domains?.map((domain, index) => {
              const Icon = icons[index];
              return (
                <Link
                  key={index}
                  href={`/solutions/${slugs[index]}`}
                  className="feature-card group animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-[2/1] overflow-hidden">
                    <img
                      src={images[index]}
                      alt={domain.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                        <Icon className="w-6 h-6 text-[#042aff]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#042aff] transition-colors">
                          {domain.name}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                          {domain.description}
                        </p>
                        <div className="flex items-center gap-3 mb-4">
                          <span className="badge text-xs">{domain.serviceCount}</span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm text-[#042aff] font-medium">
                          Explore
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default SolutionsOverview;
