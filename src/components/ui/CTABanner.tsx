'use client';

import Link from 'next/link';

interface CTABannerProps {
  title: string;
  titleAccent?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

const CTABanner = ({
  title,
  titleAccent,
  subtitle,
  primaryLabel = 'Demander une D\u00e9mo',
  primaryHref = '/contact',
  secondaryLabel = 'Documentation Technique',
  secondaryHref = '/resources',
}: CTABannerProps) => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-6">
        <div className="card-glass p-10 lg:p-16 text-center max-w-4xl mx-auto animate-fade-in-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            {title}{' '}
            {titleAccent && <span className="text-gradient">{titleAccent}</span>}
          </h2>
          {subtitle && (
            <p className="text-blue-200/60 mb-8 max-w-xl mx-auto text-lg">
              {subtitle}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={primaryHref} className="pill-btn pill-btn-primary">
              {primaryLabel}
            </Link>
            <Link href={secondaryHref} className="pill-btn pill-btn-secondary">
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
