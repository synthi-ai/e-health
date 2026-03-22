'use client';

import Link from 'next/link';
import {
  Database,
  Radio,
  Globe,
  BarChart3,
  ShieldCheck,
  Smartphone,
  Zap,
  Heart,
  FlaskConical,
  Landmark,
  Building2,
  ArrowRight,
  Check,
  X,
} from 'lucide-react';
import { useTranslation } from '@/i18n/context';

const layerIcons = [Database, Radio, Globe, BarChart3, ShieldCheck, Smartphone];
const layerColors = ['#042aff', '#7c3aed', '#0891b2', '#059669', '#dc2626', '#f59e0b'];

const capabilityIcons = [Zap, Heart, BarChart3, Radio, Globe, ShieldCheck];

const audienceIcons = [Landmark, Building2, FlaskConical, ShieldCheck];

const DataContent = () => {
  const { t } = useTranslation();

  const architectureLayers = t('data.architecture.layers') as Array<{ title: string; description: string }>;
  const capabilities = t('data.capabilities.items') as Array<{ title: string; description: string }>;
  const audiences = t('data.audiences.items') as Array<{ title: string; bullets: string[] }>;
  const comparisonRows = t('data.comparison.rows') as Array<[string, string]>;
  const comparisonHeaders = t('data.comparison.headers') as [string, string];

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[800px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="https://www.datavant.com/wp-content/uploads/2025/12/Datavant-circles-animation-white-transcode.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <div className="badge mb-6">{t('data.hero.badge')}</div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.08] tracking-tight text-gray-900">
                {t('data.hero.title')}{' '}
                <span className="text-[#042aff]">{t('data.hero.titleAccent')}</span>
              </h1>

              <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
                {t('data.hero.subtitle')}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/platform" className="btn-primary">
                  {t('data.hero.cta1')}
                </Link>
                <Link href="/contact" className="btn-secondary">
                  {t('data.hero.cta2')}
                </Link>
              </div>
            </div>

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

      {/* ── Stats Bar ── */}
      <section className="bg-[#0f172a] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: t('data.stats.events'), label: t('data.stats.eventsLabel') },
              { value: t('data.stats.latency'), label: t('data.stats.latencyLabel') },
              { value: t('data.stats.uptime'), label: t('data.stats.uptimeLabel') },
              { value: t('data.stats.tps'), label: t('data.stats.tpsLabel') },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Architecture Diagram ── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#042aff] font-semibold text-sm mb-3 uppercase tracking-wider">
              {t('data.architecture.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('data.architecture.title')}
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              {t('data.architecture.subtitle')}
            </p>
          </div>

          <div className="space-y-4">
            {architectureLayers.map((layer, i) => {
              const Icon = layerIcons[i];
              const color = layerColors[i];
              return (
                <div
                  key={i}
                  className="group flex items-start gap-4 p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md hover:border-gray-200 transition-all"
                  style={{ borderLeftWidth: 4, borderLeftColor: color }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}10` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{layer.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{layer.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Capabilities Grid ── */}
      <section className="py-20 lg:py-28 bg-[#f9fafb]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#042aff] font-semibold text-sm mb-3 uppercase tracking-wider">
              {t('data.capabilities.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('data.capabilities.title')}
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              {t('data.capabilities.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => {
              const Icon = capabilityIcons[i];
              return (
                <div key={i} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md hover:border-gray-200 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-[#eef2ff] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#042aff]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{cap.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{cap.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Who Benefits ── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#042aff] font-semibold text-sm mb-3 uppercase tracking-wider">
              {t('data.audiences.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('data.audiences.title')}
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              {t('data.audiences.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {audiences.map((aud, i) => {
              const Icon = audienceIcons[i];
              return (
                <div key={i} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md hover:border-gray-200 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-[#eef2ff] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#042aff]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-3">{aud.title}</h3>
                  <ul className="space-y-2">
                    {aud.bullets.map((bullet, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-500">
                        <ArrowRight className="w-3.5 h-3.5 text-[#042aff] mt-0.5 flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Comparison Table ── */}
      <section className="py-20 lg:py-28 bg-[#f9fafb]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('data.comparison.title')}
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              {t('data.comparison.subtitle')}
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
            <div className="grid grid-cols-2 bg-[#0f172a]">
              <div className="px-6 py-4 text-sm font-semibold text-gray-400">
                {comparisonHeaders[0]}
              </div>
              <div className="px-6 py-4 text-sm font-semibold text-white">
                {comparisonHeaders[1]}
              </div>
            </div>
            {comparisonRows.map((row, i) => (
              <div key={i} className={`grid grid-cols-2 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                <div className="px-6 py-4 text-sm text-gray-500 flex items-center gap-2">
                  <X className="w-4 h-4 text-red-400 flex-shrink-0" />
                  {row[0]}
                </div>
                <div className="px-6 py-4 text-sm text-gray-900 font-medium flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                  {row[1]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
};

export default DataContent;
