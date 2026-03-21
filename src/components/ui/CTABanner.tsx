'use client';

import Link from 'next/link';
import { useTranslation } from '@/i18n/context';

interface CTABannerProps {
  title?: string;
  titleAccent?: string;
  subtitle?: string;
}

const CTABanner = ({ title, titleAccent, subtitle }: CTABannerProps) => {
  const { t } = useTranslation();

  return (
    <section className="bg-[#0f172a] py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          {title || t('cta.title')}{' '}
          {titleAccent && <span className="text-[#042aff]">{titleAccent}</span>}
        </h2>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
          {subtitle || t('cta.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-primary text-base !px-8 !py-3.5 justify-center">
            {t('cta.btn1')}
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-[#334155] text-white font-semibold hover:bg-white/5 transition-colors"
          >
            {t('cta.btn2')}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
