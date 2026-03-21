"use client";

import Link from 'next/link';
import { useTranslation } from '@/i18n/context';

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative bg-white pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div className="animate-fade-in-up">
            <div className="badge mb-6">{t('hero.badge')}</div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.08] tracking-tight text-gray-900">
              {t('hero.title')}{' '}
              <span className="text-[#042aff]">{t('hero.titleAccent')}</span>
            </h1>

            <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-10">
              {[
                { value: t('hero.stat1'), label: t('hero.stat1Label') },
                { value: t('hero.stat2'), label: t('hero.stat2Label') },
                { value: t('hero.stat3'), label: t('hero.stat3Label') },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-[#042aff]">{value}</div>
                  <div className="text-sm text-gray-400">{label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="btn-primary">
                {t('hero.cta1')}
              </Link>
              <Link href="/contact" className="btn-secondary">
                {t('hero.cta2')}
              </Link>
            </div>
          </div>

          {/* Right — Image */}
          <div className="hidden lg:block animate-fade-in-up delay-200">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop"
                alt="Digital Health Platform"
                className="rounded-xl shadow-lg w-full object-cover"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-gray-100 p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Status</div>
                    <div className="text-sm font-semibold text-gray-900">99.99% Uptime</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg border border-gray-100 p-4 animate-float delay-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#042aff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Security</div>
                    <div className="text-sm font-semibold text-gray-900">Zero-Trust</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
