"use client";

import { Zap, Clock, Shield, Activity } from 'lucide-react';
import StatsBar from '@/components/ui/StatsBar';

const stats = [
  { value: '10,000+', label: 'TPS', icon: Zap },
  { value: '< 100ms', label: 'Latency', icon: Clock },
  { value: '99.99%', label: 'Uptime', icon: Shield },
  { value: '500M+', label: 'Events/day', icon: Activity },
];

const StatsBarSection = () => {
  return (
    <section className="py-16 lg:py-20 section-gradient">
      <div className="container mx-auto px-6">
        <StatsBar stats={stats} />
      </div>
    </section>
  );
};

export default StatsBarSection;
