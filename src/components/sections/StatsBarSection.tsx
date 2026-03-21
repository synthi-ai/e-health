"use client";

import StatsBar from '@/components/ui/StatsBar';
import { useTranslation } from '@/i18n/context';

const StatsBarSection = () => {
  const { t } = useTranslation();

  const stats = [
    { value: t('stats.tps'), label: t('stats.tpsLabel') },
    { value: t('stats.uptime'), label: t('stats.uptimeLabel') },
    { value: t('stats.latency'), label: t('stats.latencyLabel') },
    { value: t('stats.events'), label: t('stats.eventsLabel') },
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
