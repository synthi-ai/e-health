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

          {/* Right — Circles Animation Video */}
          <div className="hidden lg:block animate-fade-in-up delay-200">
            <div className="rounded-xl overflow-hidden">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto rounded-xl"
                src="https://www.datavant.com/wp-content/uploads/2025/12/Datavant-circles-animation-white-transcode.mp4"
              />
            </div>
          </div>
        </div>

        {/* Mobile video */}
        <div className="lg:hidden mt-10 animate-fade-in-up delay-200">
          <div className="rounded-xl overflow-hidden">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-auto rounded-xl"
              src="https://www.datavant.com/wp-content/uploads/2025/12/Datavant-circles-animation-white-transcode.mp4"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
