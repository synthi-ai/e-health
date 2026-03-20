"use client";

import Link from 'next/link';
import { ChevronDown, Shield, Lock, Fingerprint, Zap, Clock, Activity } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/ehealth.png"
          alt="National Health Digital Backbone"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060b18]/85 via-[#060b18]/70 to-[#060b18]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060b18]/80 via-transparent to-[#060b18]/60" />
      </div>

      {/* Content — Split Layout */}
      <div className="relative z-10 container mx-auto px-6 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="animate-fade-in-up">
            <div className="badge mb-6">
              <Zap className="w-3.5 h-3.5" />
              National Health Digital Backbone
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.08] tracking-tight">
              L&apos;Infrastructure de{' '}
              <span className="text-gradient">V&eacute;rit&eacute; M&eacute;dicale</span>
            </h1>

            <p className="text-lg text-blue-100/70 mb-8 max-w-lg leading-relaxed">
              Remplace la confiance administrative par la confiance cryptographique.
              Souverainet&eacute; patient, interop&eacute;rabilit&eacute; native, tra&ccedil;abilit&eacute; totale.
            </p>

            {/* Stats inline */}
            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { icon: Activity, value: '10,000+', label: 'TPS' },
                { icon: Clock, value: '99.99%', label: 'Disponibilit\u00e9' },
                { icon: Zap, value: '500M+', label: '\u00c9v\u00e9nements/jour' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{value}</div>
                    <div className="text-xs text-blue-200/50">{label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs — Pill shaped */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/platform" className="pill-btn pill-btn-primary">
                Explorer la Plateforme
              </Link>
              <Link href="/resources" className="pill-btn pill-btn-secondary">
                Lire le Livre Blanc
              </Link>
            </div>
          </div>

          {/* Right Column — Floating stat cards over image */}
          <div className="hidden lg:block relative">
            <div className="relative">
              <img
                src="/images/ehealth-1.png"
                alt="Platform visualization"
                className="rounded-2xl border border-white/[0.08] shadow-2xl opacity-80"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#060b18]/60 via-transparent to-transparent" />

              {/* Floating cards */}
              <div className="absolute -left-6 top-1/4 card-glass p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xs text-blue-200/50">S&eacute;curit&eacute;</div>
                    <div className="text-sm font-semibold text-white">Zero-Trust</div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 top-1/2 card-glass p-4 animate-float delay-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                    <Fingerprint className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs text-blue-200/50">Identit&eacute;</div>
                    <div className="text-sm font-semibold text-white">SSI / DID</div>
                  </div>
                </div>
              </div>

              <div className="absolute left-1/4 -bottom-4 card-glass p-4 animate-float delay-400">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Lock className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-blue-200/50">Blockchain</div>
                    <div className="text-sm font-semibold text-white">Hyperledger</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust indicators below */}
        <div className="mt-16 flex flex-wrap justify-center gap-4 animate-fade-in-up delay-300">
          {[
            { label: 'SSI Patient Sovereignty', icon: Fingerprint },
            { label: 'Hyperledger Fabric', icon: Shield },
            { label: 'Zero-Trust Architecture', icon: Lock },
          ].map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] backdrop-blur-sm"
            >
              <Icon className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-sm text-blue-200/80">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <a
          href="#platform-overview"
          className="flex flex-col items-center gap-2 text-blue-300/50 hover:text-blue-300 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">D&eacute;couvrir</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
