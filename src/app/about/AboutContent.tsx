"use client";

import { Users } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const AboutContent = () => {
  const { t } = useTranslation();

  const principles = t('about.principles') as unknown as Array<{
    title: string;
    description: string;
  }>;

  const roadmap = t('about.roadmap') as unknown as {
    title: string;
    phases: Array<{
      name: string;
      period: string;
      items: string[];
    }>;
  };

  return (
    <>
      <section className="relative min-h-[800px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="https://www.datavant.com/wp-content/uploads/2025/12/Datavant-circles-animation-white-transcode.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
          <SectionHeader
            eyebrow={t('about.eyebrow')}
            title={t('about.title')}
            subtitle={t('about.subtitle')}
          />
        </div>
      </section>

      {/* Vision */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            {(t('about.vision') as unknown as { title: string }).title}
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            {(t('about.vision') as unknown as { description: string }).description}
          </p>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Trust-by-Design" title="Core Principles" />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {principles?.map((p, i) => (
              <div key={i} className="card-glass-hover p-8 group animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#042aff] transition-colors">{p.title}</h3>
                <p className="text-gray-500 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader title={roadmap?.title || 'Development Roadmap'} />
          <div className="grid lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {roadmap?.phases?.map((phase, i) => (
              <div key={i} className="card-glass-hover p-6 animate-fade-in-up" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="text-sm font-bold text-[#042aff] mb-1">{phase.name}</div>
                <div className="text-xs text-gray-400 mb-4">{phase.period}</div>
                <ul className="space-y-2">
                  {phase.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-[#042aff] rounded-full mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Team" title="The Experts Behind NHDB" />
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-12">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">We are hiring</h3>
              <p className="text-gray-500 mb-6">Join our team to build tomorrow&apos;s healthcare infrastructure.</p>
              <a href="/contact" className="btn-primary">Contact Us</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutContent;
