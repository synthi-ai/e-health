"use client";

import { useTranslation } from '@/i18n/context';

const BenefitsSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        {/* Benefit 1 */}
        <div className="grid lg:grid-cols-2 gap-12 items-center animate-fade-in-up">
          <div>
            <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#042aff] mb-4">
              {t('benefits.stat1')}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {t('benefits.stat1Text')}
            </h3>
            <p className="text-gray-500 leading-relaxed">
              {t('benefits.stat1Detail')}
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=700&h=500&fit=crop"
              alt="Digital health infrastructure"
              className="rounded-xl shadow-lg w-full object-cover"
            />
          </div>
        </div>

        {/* Benefit 2 */}
        <div className="grid lg:grid-cols-2 gap-12 items-center animate-fade-in-up">
          <div className="order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=700&h=500&fit=crop"
              alt="Healthcare technology"
              className="rounded-xl shadow-lg w-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#042aff] mb-4">
              {t('benefits.stat2')}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {t('benefits.stat2Text')}
            </h3>
            <p className="text-gray-500 leading-relaxed">
              {t('benefits.stat2Detail')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
