"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Activity, Shield, Globe, Zap, Brain, TrendingUp } from 'lucide-react';

const MissionSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeDataPoint, setActiveDataPoint] = useState(0);
  const [animationPhase, setAnimationPhase] = useState(0);
  const sectionRef = useRef(null);
  const hologramRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e:MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDataPoint(prev => (prev + 1) % 6);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const phaseInterval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(phaseInterval);
  }, []);

  const features = [
    {
      icon: Activity,
      title: 'Real-time health monitoring',
      description: 'Continuous monitoring of vital signs and health indicators',
      color: 'from-blue-500 to-cyan-400',
      glowColor: 'shadow-blue-500/50'
    },
    {
      icon: Shield,
      title: 'Personalized care solutions',
      description: 'Tailored healthcare recommendations based on individual data',
      color: 'from-cyan-500 to-blue-400',
      glowColor: 'shadow-cyan-500/50'
    },
    {
      icon: Globe,
      title: 'Global accessibility',
      description: 'Healthcare solutions available anywhere in the world',
      color: 'from-blue-600 to-purple-500',
      glowColor: 'shadow-purple-500/50'
    },
  ];

  const dataPoints = [
    { icon: Activity, label: 'Heart Rate', value: '72 BPM', color: '#ef4444' },
    { icon: Brain, label: 'Neural Activity', value: '85%', color: '#8b5cf6' },
    { icon: Activity, label: 'Blood Pressure', value: '120/80', color: '#06b6d4' },
    { icon: TrendingUp, label: 'Glucose Level', value: '95 mg/dL', color: '#10b981' },
    { icon: Zap, label: 'Energy Level', value: '92%', color: '#f59e0b' },
    { icon: Shield, label: 'Immunity', value: 'Strong', color: '#3b82f6' }
  ];

  return (
    <section 
      ref={sectionRef} 
      id="mission" 
      className="relative py-20 bg-gradient-to-br from-blue-950 via-purple-950 to-blue-900 overflow-hidden"
    >
      {/* Background neural network */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-10" viewBox="0 0 1000 600">
          <defs>
            <pattern id="neuralNetwork" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="2" fill="#60a5fa" opacity="0.5">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite"/>
              </circle>
              <line x1="50" y1="50" x2="100" y2="25" stroke="#60a5fa" strokeWidth="1" opacity="0.3"/>
              <line x1="50" y1="50" x2="100" y2="75" stroke="#60a5fa" strokeWidth="1" opacity="0.3"/>
              <line x1="50" y1="50" x2="0" y2="25" stroke="#60a5fa" strokeWidth="1" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#neuralNetwork)" />
        </svg>
      </div>

      {/* Particules de données flottantes */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/40 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${6 + Math.random() * 4}s`
          }}
        />
      ))}

      {/* Champ d'énergie qui suit la souris */}
      <div
        className="fixed w-96 h-96 pointer-events-none z-10"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
          filter: 'blur(2px)'
        }}
      />

      <div className="container mx-auto px-6 relative z-20">
        {/* Header futuriste */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-blue-950/40 backdrop-blur-lg border border-blue-400/30 rounded-full px-6 py-3 mb-8">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-blue-300 text-sm font-medium tracking-wide">MISSION PROTOCOL</span>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-8 relative">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Our Mission
            </span>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-cyan-400/20 rounded-lg blur-lg opacity-50"></div>
          </h2>
          
          <div className="relative w-32 h-1 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full animate-pulse"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Côté gauche - Contenu */}
          <div className="space-y-8">
            <div className="relative">
              <h3 className="text-3xl md:text-4xl font-bold mb-8 text-white relative">
                Integrates over 
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent ml-2">
                  40+ health data points
                </span>
                <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600/50 to-transparent"></div>
              </h3>
            </div>

            <div className="relative bg-gradient-to-br from-blue-950/50 to-purple-950/50 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-400/5 rounded-3xl"></div>
              <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed relative z-10">
                Provide care anywhere, ensuring you feel safe and protected wherever you are. 
                Our advanced system monitors, analyzes, and responds to health indicators in real-time.
              </p>

              {/* Features avec design futuriste */}
              <div className="space-y-6 relative z-10">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="group relative bg-gradient-to-r from-blue-950/40 to-purple-950/40 backdrop-blur-sm border border-blue-400/20 rounded-2xl p-6 hover:border-blue-400/50 transition-all duration-500 hover:scale-105"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`relative p-4 rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg ${feature.glowColor} group-hover:shadow-xl transition-all duration-300`}>
                        <feature.icon className="w-6 h-6 text-white" />
                        <div className="absolute inset-0 bg-white/10 rounded-2xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-lg text-white mb-2 group-hover:text-blue-300 transition-colors">
                          {feature.title}
                        </h4>
                        <p className="text-blue-200 group-hover:text-blue-100 transition-colors">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Effet de scan */}
                    <div className="absolute inset-0 rounded-2xl overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Côté droit - Interface holographique avancée */}
          <div className="relative">
            {/* Hologramme principal */}
            <div 
              ref={hologramRef}
              className="relative bg-gradient-to-br from-blue-950/60 to-purple-950/60 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-8 overflow-hidden"
            >
              {/* Background pattern holographique */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <defs>
                    <pattern id="holographicGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <circle cx="20" cy="20" r="1" fill="#60a5fa" opacity="0.5"/>
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#60a5fa" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#holographicGrid)" />
                </svg>
              </div>

              {/* Interface de contrôle principale */}
              <div className="relative bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-3xl p-6 border border-blue-400/20 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400 font-medium">Health Matrix Active</span>
                  </div>
                  <div className="text-blue-300 font-mono text-sm">
                    {new Date().toLocaleTimeString()}
                  </div>
                </div>

                {/* Grille de données 3D */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {dataPoints.slice(0, 6).map((point, index) => (
                    <div
                      key={index}
                      className={`relative h-20 rounded-xl border transition-all duration-500 ${
                        activeDataPoint === index 
                          ? 'border-blue-400/60 shadow-lg shadow-blue-500/25 scale-105' 
                          : 'border-blue-400/20'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${point.color}20, ${point.color}05)`,
                      }}
                    >
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <point.icon 
                          className="w-5 h-5 mb-1" 
                          style={{ color: point.color }}
                        />
                        <span className="text-xs text-blue-200 font-medium">{point.label}</span>
                      </div>
                      
                      {/* Effet de scan actif */}
                      {activeDataPoint === index && (
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-blue-400/20 to-transparent animate-pulse"></div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Affichage central des statistiques */}
                <div className="text-center relative">
                  <div className="relative inline-block">
                    <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent mb-2">
                      40+
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-lg blur-xl"></div>
                  </div>
                  <div className="text-blue-300 font-medium text-lg mb-4">Health Data Points</div>
                  
                  {/* Barres de progression circulaires */}
                  <div className="flex justify-center space-x-4">
                    {[85, 92, 78].map((value, index) => (
                      <div key={index} className="relative w-16 h-16">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="32"
                            cy="32"
                            r="28"
                            stroke="#1e40af"
                            strokeWidth="4"
                            fill="none"
                            opacity="0.3"
                          />
                          <circle
                            cx="32"
                            cy="32"
                            r="28"
                            stroke={`url(#gradient${index})`}
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray={`${2 * Math.PI * 28}`}
                            strokeDashoffset={`${2 * Math.PI * 28 * (1 - value / 100)}`}
                            className="transition-all duration-1000"
                          />
                          <defs>
                            <linearGradient id={`gradient${index}`}>
                              <stop offset="0%" stopColor="#60a5fa"/>
                              <stop offset="100%" stopColor="#22d3ee"/>
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-bold text-blue-300">{value}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Orbital scanner */}
                <div className="absolute -top-6 -right-6 w-24 h-24">
                  <div className="absolute inset-0 border-2 border-blue-400/30 rounded-full animate-spin-slow"></div>
                  <div className="absolute inset-2 border border-cyan-400/20 rounded-full animate-spin-reverse"></div>
                  <div className="absolute inset-4 border border-blue-300/10 rounded-full animate-spin-slow"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Panneau de données en temps réel */}
              <div className="grid grid-cols-2 gap-4">
                {dataPoints.slice(0, 4).map((point, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-blue-900/40 to-cyan-900/40 backdrop-blur-sm border border-blue-400/20 rounded-xl p-4 hover:border-blue-400/40 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-3">
                      <div 
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: `${point.color}20` }}
                      >
                        <point.icon 
                          className="w-4 h-4" 
                          style={{ color: point.color }}
                        />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm">{point.value}</div>
                        <div className="text-blue-300 text-xs">{point.label}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Connexions de données animées */}
              <div className="absolute inset-0 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <defs>
                    <linearGradient id="dataFlow" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.8"/>
                      <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.6"/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4"/>
                    </linearGradient>
                  </defs>
                  <path 
                    d="M50,100 Q200,50 350,150 T300,300 Q150,350 50,250 T100,150" 
                    fill="none" 
                    stroke="url(#dataFlow)" 
                    strokeWidth="2"
                    className="animate-dash"
                  />
                  <path 
                    d="M100,50 Q250,100 350,200 T250,350 Q100,300 50,200 T150,100" 
                    fill="none" 
                    stroke="url(#dataFlow)" 
                    strokeWidth="1"
                    className="animate-dash"
                    style={{ animationDelay: '1s' }}
                  />
                </svg>
              </div>
            </div>

            {/* Éléments décoratifs flottants */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-2 border-blue-400/30 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-6 h-6 border-2 border-cyan-400/30 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 -left-2 w-1 h-12 bg-gradient-to-b from-blue-400/50 to-transparent"></div>
            <div className="absolute top-1/4 -right-2 w-1 h-16 bg-gradient-to-b from-cyan-400/50 to-transparent"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(180deg); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        @keyframes dash {
          0% { stroke-dasharray: 0 100; }
          50% { stroke-dasharray: 100 100; }
          100% { stroke-dasharray: 100 0; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 20s linear infinite;
        }
        
        .animate-dash {
          animation: dash 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default MissionSection;