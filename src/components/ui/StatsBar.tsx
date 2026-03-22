'use client';

import { useInView } from 'react-intersection-observer';
import { useEffect, useState, useRef } from 'react';

interface Stat {
  value: string;
  label: string;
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
    if (!numericMatch) { setDisplay(value); return; }

    const prefix = numericMatch[1];
    const numStr = numericMatch[2].replace(/,/g, '');
    const suffix = numericMatch[3];
    const target = parseInt(numStr);
    const duration = 1500;
    const steps = 40;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplay(`${prefix}${current.toLocaleString()}${suffix}`);
      if (step >= steps) { clearInterval(timer); setDisplay(value); }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [inView, value]);

  return <span>{display}</span>;
};

const StatsBar = ({ stats }: StatsBarProps) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat, i) => (
        <div key={i} className="text-center animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
          <div className="text-3xl md:text-4xl font-bold text-[#042aff] mb-1">
            <AnimatedNumber value={stat.value} inView={inView} />
          </div>
          <div className="text-sm text-gray-500">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
