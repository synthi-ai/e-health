"use client";

import StatsBar from '@/components/ui/StatsBar';
import { useTranslation } from '@/i18n/context';

const StatsBarSection = () => {
  const { t } = useTranslation();

  const stats = [
    { value: t('hero.stat1'), label: t('hero.stat1Label') },
    { value: t('hero.stat2'), label: t('hero.stat2Label') },
    { value: t('hero.stat3'), label: t('hero.stat3Label') },
    { value: '500M+', label: 'Events/day' },
  ];

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <StatsBar stats={stats} />
      </div>
    </section>
  );
};

export default StatsBarSection;
