"use client";

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const images = [
  'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
];

const slugs = ['care', 'diagnostic', 'public-health', 'citizen', 'care', 'public-health'];

const SolutionsGridSection = () => {
  const { t } = useTranslation();

  const items = t('features.items') as unknown as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow={t('features.eyebrow')}
          title={t('features.title')}
          subtitle={t('features.subtitle')}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items?.map((item, index) => (
            <Link
              key={index}
              href={`/solutions/${slugs[index]}`}
              className="feature-card group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={images[index]}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-[#042aff] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm text-[#042aff] font-medium">
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsGridSection;
