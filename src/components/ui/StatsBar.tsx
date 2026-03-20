'use client';

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { LucideIcon } from 'lucide-react';

interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

interface StatsBarProps {
  stats: Stat[];
}

const AnimatedNumber = ({ value, inView }: { value: string; inView: boolean }) => {
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const numericMatch = value.match(/^([<>]?\s*)(\d[\d,]*)(.*)/);
    if (!numericMatch) {
      setDisplay(value);
      return;
    }

    const prefix = numericMatch[1];
    const numStr = numericMatch[2].replace(/,/g, '');
    const suffix = numericMatch[3];
    const target = parseInt(numStr);
    const duration = 1500;
    const steps = 40;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      const formatted = current.toLocaleString();
      setDisplay(`${prefix}${formatted}${suffix}`);

      if (step >= steps) {
        clearInterval(timer);
        setDisplay(value);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value]);

  return <span>{display}</span>;
};

const StatsBar = ({ stats }: StatsBarProps) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="card-glass p-8 lg:p-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="stat-card animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <stat.icon className="w-7 h-7 text-cyan-400 mx-auto mb-3" />
            <div className="stat-value">
              <AnimatedNumber value={stat.value} inView={inView} />
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsBar;
