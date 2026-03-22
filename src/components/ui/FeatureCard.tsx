'use client';

import Link from 'next/link';
import { LucideIcon, ArrowRight } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  linkText?: string;
  delay?: number;
}

const FeatureCard = ({ icon: Icon, title, description, href, linkText = 'En savoir plus', delay = 0 }: FeatureCardProps) => {
  return (
    <div
      className="feature-card-lg group animate-fade-in-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors">
        <Icon className="w-6 h-6 text-cyan-400" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-cyan-300 transition-colors">
        {title}
      </h3>
      <p className="text-blue-200/60 text-sm leading-relaxed mb-4">
        {description}
      </p>
      {href && (
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
        >
          {linkText}
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      )}
    </div>
  );
};

export default FeatureCard;
