"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Shield, Brain, Heart, Activity, Zap, Users, Target, Award, ChevronRight, Play, Sparkles, ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeFeature, setActiveFeature] = useState(0);
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e : MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Diagnostics",
      description: "Intelligence artificielle avancée pour des diagnostics précis",
      progress: 95,
      metric: "95%"
    },
    {
      icon: Shield,
      title: "Blockchain Security", 
      description: "Sécurité blockchain pour protéger vos données médicales",
      progress: 100,
      metric: "100%"
    },
    {
      icon: Activity,
      title: "Real-time Monitoring",
      description: "Surveillance en temps réel de vos paramètres vitaux",
      progress: 88,
      metric: "24/7"
    },
    {
      icon: Heart,
      title: "Personalized Care",
      description: "Soins personnalisés basés sur vos données génétiques",
      progress: 92,
      metric: "92%"
    }
  ];

  const ctaFeatures = [
    { icon: Zap, title: "Diagnostic Instantané", desc: "Résultats en moins de 30 secondes" },
    { icon: Users, title: "Équipe Médicale 24/7", desc: "Support médical disponible en permanence" },
    { icon: Target, title: "Précision Maximale", desc: "99.7% de précision dans nos diagnostics" },
    { icon: Award, title: "Certifié Medical", desc: "Approuvé par les autorités de santé" }
  ];

  const stats = [
    { number: "50K+", label: "Patients Traités", icon: Users },
    { number: "99.7%", label: "Précision", icon: Target },
    { number: "24/7", label: "Support", icon: Heart },
    { number: "500+", label: "Médecins", icon: Award }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section avec Background Image Visible */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image - Plus visible */}
        <div className="absolute inset-0">
          <div ref={imageRef} className="relative w-full h-full">
            <img
              src="/images/ehealth.png"
              alt="Doctor using advanced EHR system"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Overlay léger pour contraste - beaucoup plus transparent */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 via-blue-900/30 to-purple-950/40" />
          
          {/* Overlay additionnel très subtil */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/30 via-transparent to-blue-950/20" />
        </div>

        {/* Particules flottantes subtiles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          />
        ))}

        {/* Champ neural qui suit la souris - plus subtil */}
        <div
          className="fixed w-96 h-96 pointer-events-none z-10"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            background: 'radial-gradient(circle, rgba(107, 125, 184, 0.05) 0%, transparent 70%)',
            filter: 'blur(2px)'
          }}
        />

        {/* Éléments décoratifs futuristes */}
        <div className="absolute inset-0">
          <div className="floating-element absolute top-20 left-10 w-32 h-32 bg-blue-600/5 rounded-full blur-xl" />
          <div className="floating-element absolute top-40 right-20 w-24 h-24 bg-cyan-400/5 rounded-full blur-lg" />
          <div className="floating-element absolute bottom-32 left-1/4 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl" />
        </div>
        
        {/* Main Content */}
        <div className="container mx-auto px-6 text-center relative z-10">
          <div ref={contentRef} className="opacity-100">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-8 leading-tight text-white drop-shadow-2xl">
              Building the next <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
                generation
              </span> of <br />
              human aware <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">healthcare</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white mb-12 max-w-4xl mx-auto leading-relaxed backdrop-blur-md bg-blue-950/20 rounded-2xl p-6 border border-blue-400/30 drop-shadow-xl">
              Our Mission: To address preventable diseases & health disparities from space to earth
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white hover:from-blue-700 hover:to-cyan-500 shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 border-0 h-12 px-8 text-base backdrop-blur-sm rounded-xl font-semibold">
                Discover Our Technology
              </button>
              <button className="border-2 border-blue-400 text-white hover:bg-blue-600/30 hover:text-white h-12 px-8 text-base backdrop-blur-md bg-blue-950/20 hover:border-blue-300 rounded-xl font-semibold transition-all duration-300">
                Learn More
              </button>
            </div>

            {/* Trust indicators avec glassmorphism */}
            <div className="flex flex-wrap justify-center items-center gap-8 mt-12 text-white">
              <div className="flex items-center space-x-2 backdrop-blur-md bg-blue-950/30 px-4 py-2 rounded-full border border-blue-400/40">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">AI-Powered Diagnostics</span>
              </div>
              <div className="flex items-center space-x-2 backdrop-blur-md bg-blue-950/30 px-4 py-2 rounded-full border border-blue-400/40">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Blockchain Security</span>
              </div>
              <div className="flex items-center space-x-2 backdrop-blur-md bg-blue-950/30 px-4 py-2 rounded-full border border-blue-400/40">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Real-time Monitoring</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center backdrop-blur-md bg-blue-950/20">
            <ChevronDown className="w-4 h-4 text-blue-400 mt-2" />
          </div>
        </div>

        {/* Éléments décoratifs futuristes */}
        <div className="absolute top-1/4 left-4 w-1 h-20 bg-gradient-to-b from-transparent via-blue-400/50 to-transparent"></div>
        <div className="absolute bottom-1/4 right-4 w-1 h-20 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent"></div>
        
        {/* Grille holographique subtile */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="futuristicGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#60a5fa" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#futuristicGrid)" />
          </svg>
        </div>
      </section>

      {/* Section Why Choose Us avec glassmorphism */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-blue-950/80 via-blue-900/80 to-purple-950/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-blue-950/40 backdrop-blur-sm border border-blue-400/30 rounded-full px-6 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
              <span className="text-blue-300 text-sm">Technologie Avancée</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Why Choose Our <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
                Platform
              </span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Interface Holographique */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-blue-950/40 to-purple-950/40 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-8 overflow-hidden">
                {/* Écran central */}
                <div className="relative bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl p-6 border border-blue-400/20 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-400 text-sm font-medium">System Active</span>
                    </div>
                    <div className="text-blue-300 text-sm">Real-time Data</div>
                  </div>

                  {/* Curseurs AI animés */}
                  {features.map((feature, index) => (
                    <div key={index} className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <feature.icon className="w-4 h-4 text-blue-400" />
                          <span className="text-sm text-blue-200">{feature.title}</span>
                        </div>
                        <span className="text-cyan-400 text-sm font-mono">{feature.metric}</span>
                      </div>
                      <div className="w-full bg-blue-950/40 h-2 rounded-full overflow-hidden backdrop-blur-sm">
                        <div
                          className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full transition-all duration-1000 ease-out relative"
                          style={{ width: `${feature.progress}%` }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Orbital rings */}
                  <div className="absolute -top-4 -right-4 w-20 h-20">
                    <div className="absolute inset-0 border-2 border-blue-400/30 rounded-full animate-spin-slow"></div>
                    <div className="absolute inset-2 border border-cyan-400/20 rounded-full animate-spin-reverse"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features améliorées */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`group relative bg-gradient-to-r from-blue-950/40 to-purple-950/40 backdrop-blur-lg border rounded-2xl p-6 transition-all duration-500 hover:scale-105 cursor-pointer ${
                    activeFeature === index
                      ? 'border-blue-400/50 shadow-lg shadow-blue-500/25'
                      : 'border-blue-400/20 hover:border-blue-400/40'
                  }`}
                  onMouseEnter={() => setActiveFeature(index)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`relative p-3 rounded-xl transition-all duration-300 ${
                      activeFeature === index
                        ? 'bg-gradient-to-br from-blue-600 to-cyan-500'
                        : 'bg-blue-950/50 group-hover:bg-blue-900/50'
                    }`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-blue-200 mb-3 group-hover:text-blue-100 transition-colors">
                        {feature.description}
                      </p>
                      <div className="flex items-center space-x-3">
                        <div className="flex-1 bg-blue-950/50 h-1 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full transition-all duration-1000"
                            style={{ width: `${feature.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-cyan-400 font-mono text-sm">{feature.metric}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section CTA avec glassmorphism */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-purple-950/80 via-blue-900/80 to-blue-950/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-400/10 rounded-3xl blur-xl"></div>
            <div className="relative bg-gradient-to-br from-blue-950/50 to-purple-950/50 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-12 overflow-hidden">
              <div className="relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                  <div className="inline-flex items-center space-x-2 bg-blue-950/50 backdrop-blur-sm border border-blue-400/30 rounded-full px-6 py-2 mb-6">
                    <Play className="w-4 h-4 text-green-400 animate-pulse" />
                    <span className="text-blue-300 text-sm">Commencez Maintenant</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                    Our Mission: To address preventable diseases & health disparities from space to earth
                  </h2>
                  <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
                    Rejoignez la révolution médicale et découvrez comment notre technologie peut transformer votre pratique.
                  </p>
                </div>

                {/* Grille de fonctionnalités */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  {ctaFeatures.map((feature, index) => (
                    <div
                      key={index}
                      className="group relative bg-gradient-to-br from-blue-900/40 to-cyan-900/40 backdrop-blur-lg border border-blue-400/20 rounded-2xl p-6 hover:border-blue-400/40 transition-all duration-300 hover:scale-105"
                    >
                      <div className="text-center">
                        <div className="relative mx-auto w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                          <feature.icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-blue-200 text-sm group-hover:text-blue-100 transition-colors">
                          {feature.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Boutons CTA */}
                <div className="text-center mb-16">
                  <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <button className="group relative bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-blue-700 hover:to-cyan-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25">
                      <span className="relative z-10 flex items-center space-x-2">
                        <span>Discover Our Technology</span>
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                    </button>
                    
                    <button className="group relative border-2 border-blue-400 text-blue-300 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-blue-600/20 hover:text-white transition-all duration-300 hover:scale-105 backdrop-blur-sm">
                      <span className="relative z-10 flex items-center space-x-2">
                        <Activity className="w-5 h-5 animate-pulse" />
                        <span>Learn More</span>
                      </span>
                    </button>
                  </div>
                </div>

                {/* Statistiques */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="group text-center bg-gradient-to-br from-blue-950/40 to-purple-950/40 backdrop-blur-lg border border-blue-400/20 rounded-2xl p-6 hover:border-blue-400/40 transition-all duration-300 hover:scale-105"
                    >
                      <div className="relative mx-auto w-12 h-12 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                        <stat.icon className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                        {stat.number}
                      </div>
                      <div className="text-blue-200 text-sm group-hover:text-blue-100 transition-colors">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 15s linear infinite;
        }
        
        .floating-element {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default HeroSection;