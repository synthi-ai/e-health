"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Brain, Zap, Shield, Activity, Database, Radar, Gauge } from 'lucide-react';

const TechnologySection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [diagnosticProgress, setDiagnosticProgress] = useState(0);
  const [responseProgress, setResponseProgress] = useState(0);
  const [activeDataStream, setActiveDataStream] = useState(0);
  const [systemStatus, setSystemStatus] = useState('INITIALIZING');
  const sectionRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e:MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Animation séquentielle des barres de progression
    const timer1 = setTimeout(() => {
      setDiagnosticProgress(92);
      setSystemStatus('ANALYZING');
    }, 1000);

    const timer2 = setTimeout(() => {
      setResponseProgress(96);
      setSystemStatus('OPERATIONAL');
    }, 2000);

    const timer3 = setTimeout(() => {
      setSystemStatus('OPTIMIZED');
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDataStream(prev => (prev + 1) % 6);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const dataStreams = [
    { icon: Brain, label: 'Neural Processing', value: '98.7%', color: '#8b5cf6' },
    { icon: Activity, label: 'Vital Monitoring', value: '100%', color: '#ef4444' },
    { icon: Database, label: 'Data Mining', value: '94.2%', color: '#10b981' },
    { icon: Radar, label: 'Pattern Recognition', value: '97.1%', color: '#f59e0b' },
    { icon: Shield, label: 'Security Protocol', value: '99.9%', color: '#3b82f6' },
    { icon: Gauge, label: 'Performance', value: '95.8%', color: '#06b6d4' }
  ];

  const healthMetrics = [
    { value: '500+', label: 'Health Data Points', icon: Database },
    { value: '< 2s', label: 'Response Time', icon: Zap },
    { value: '24/7', label: 'Monitoring', icon: Activity },
    { value: '99.9%', label: 'Uptime', icon: Shield }
  ];

  return (
    <section 
      ref={sectionRef}
      id="technology" 
      className="relative py-20 bg-gradient-to-br from-blue-950 via-purple-950 to-blue-900 overflow-hidden"
    >
      {/* Background Matrix Effect */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-5" viewBox="0 0 1000 600">
          <defs>
            <pattern id="matrixPattern" width="50" height="50" patternUnits="userSpaceOnUse">
              <rect width="50" height="50" fill="none" stroke="#60a5fa" strokeWidth="0.5" opacity="0.3"/>
              <circle cx="25" cy="25" r="1" fill="#60a5fa" opacity="0.5">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite"/>
              </circle>
              <text x="25" y="30" fontSize="8" fill="#60a5fa" textAnchor="middle" opacity="0.3">01</text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#matrixPattern)" />
        </svg>
      </div>

      {/* Particules de données flottantes */}
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${5 + Math.random() * 3}s`
          }}
        />
      ))}

      {/* Champ magnétique qui suit la souris */}
      <div
        className="fixed w-80 h-80 pointer-events-none z-10"
        style={{
          left: mousePosition.x - 160,
          top: mousePosition.y - 160,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%)',
          filter: 'blur(3px)'
        }}
      />

      <div className="container mx-auto px-6 relative z-20">
        {/* Header futuriste */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-3 bg-blue-950/50 backdrop-blur-lg border border-blue-400/30 rounded-full px-8 py-3 mb-8">
            <Cpu className="w-5 h-5 text-blue-400 animate-pulse" />
            <span className="text-blue-300 font-medium tracking-wide">ADVANCED TECHNOLOGY</span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
            </div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-8 relative">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Advanced Technology
            </span>
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-cyan-400/20 rounded-xl blur-xl opacity-60"></div>
          </h2>
          
          <div className="relative w-32 h-1 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Section 1 - Differential Diagnostic System */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Interface de diagnostic holographique */}
          <div className="order-2 lg:order-1">
            <div 
              ref={progressRef}
              className="relative bg-gradient-to-br from-blue-950/60 to-purple-950/60 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-8 overflow-hidden"
            >
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <defs>
                    <pattern id="diagnosticGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#60a5fa" strokeWidth="0.5"/>
                      <circle cx="15" cy="15" r="0.5" fill="#60a5fa" opacity="0.7"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#diagnosticGrid)" />
                </svg>
              </div>

              {/* Interface principale */}
              <div className="relative bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-2xl p-6 border border-blue-400/20 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full animate-pulse ${
                      systemStatus === 'OPERATIONAL' ? 'bg-green-400' : 
                      systemStatus === 'ANALYZING' ? 'bg-yellow-400' : 
                      systemStatus === 'OPTIMIZED' ? 'bg-blue-400' : 'bg-red-400'
                    }`}></div>
                    <span className="text-green-400 font-medium">System Status: {systemStatus}</span>
                  </div>
                </div>

                {/* Statistique centrale */}
                <div className="text-center mb-8">
                  <div className="relative inline-block">
                    <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent mb-2">
                      500+
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-lg blur-xl"></div>
                  </div>
                  <div className="text-blue-300 font-medium text-lg">Health Data Points</div>
                </div>

                {/* Barres de progression futuristes */}
                <div className="space-y-6">
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-blue-200 font-medium flex items-center space-x-2">
                        <Brain className="w-4 h-4 text-blue-400" />
                        <span>Diagnostic Accuracy</span>
                      </span>
                      <span className="text-cyan-400 font-mono text-sm">{diagnosticProgress}%</span>
                    </div>
                    <div className="relative w-full h-3 bg-blue-950/50 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-2000 ease-out relative"
                        style={{ width: `${diagnosticProgress}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-blue-200 font-medium flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-cyan-400" />
                        <span>Response Time</span>
                      </span>
                      <span className="text-cyan-400 font-mono text-sm">{responseProgress}%</span>
                    </div>
                    <div className="relative w-full h-3 bg-blue-950/50 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-2000 ease-out relative"
                        style={{ width: `${responseProgress}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scanner orbital */}
                <div className="absolute -top-4 -right-4 w-20 h-20">
                  <div className="absolute inset-0 border-2 border-blue-400/30 rounded-full animate-spin-slow"></div>
                  <div className="absolute inset-2 border border-cyan-400/20 rounded-full animate-spin-reverse"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Flux de données en temps réel */}
              <div className="grid grid-cols-3 gap-3">
                {dataStreams.slice(0, 6).map((stream, index) => (
                  <div
                    key={index}
                    className={`relative p-3 rounded-xl border transition-all duration-500 ${
                      activeDataStream === index 
                        ? 'border-blue-400/60 shadow-lg shadow-blue-500/25 scale-105' 
                        : 'border-blue-400/20'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${stream.color}15, ${stream.color}05)`,
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <stream.icon 
                        className="w-4 h-4 mb-1" 
                        style={{ color: stream.color }}
                      />
                      <span className="text-xs text-blue-200 text-center">{stream.label}</span>
                      <span className="text-xs font-mono" style={{ color: stream.color }}>
                        {stream.value}
                      </span>
                    </div>
                    
                    {/* Effet de scan actif */}
                    {activeDataStream === index && (
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-blue-400/20 to-transparent animate-pulse"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contenu textuel */}
          <div className="order-1 lg:order-2">
            <div className="relative bg-gradient-to-br from-blue-950/40 to-purple-950/40 backdrop-blur-lg border border-blue-400/20 rounded-3xl p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-400/5 rounded-3xl"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white relative">
                  Differential 
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent ml-2">
                    Diagnostic System
                  </span>
                  <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600/50 to-transparent"></div>
                </h3>

                <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
                  Integrates over 500 health data points that can be autonomously entered 
                  to propose a differential diagnostic for routine and emergency care.
                </p>

                <button className="group relative bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-blue-700 hover:to-cyan-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25">
                  <span className="relative z-10 flex items-center space-x-2">
                    <span>Learn More</span>
                    <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2 - Real-Time Multi-Modal Data */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Contenu textuel avec métriques */}
          <div>
            <div className="relative bg-gradient-to-br from-purple-950/40 to-blue-950/40 backdrop-blur-lg border border-blue-400/20 rounded-3xl p-8 mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-blue-600/5 rounded-3xl"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white relative">
                  Real-Time 
                  <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent ml-2">
                    Multi-Modal Data
                  </span>
                  <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600/50 to-transparent"></div>
                </h3>

                <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
                  Using real-time, multi-modal data to quickly assess health and provide 
                  proactive, personalized care. Ensuring timely and tailored healthcare 
                  for everyone in their unique environments.
                </p>
              </div>
            </div>

            {/* Métriques en grille */}
            <div className="grid grid-cols-2 gap-4">
              {healthMetrics.map((metric, index) => (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-blue-900/40 to-cyan-900/40 backdrop-blur-lg border border-blue-400/20 rounded-2xl p-6 hover:border-blue-400/40 transition-all duration-300 hover:scale-105 text-center"
                >
                  <div className="relative mx-auto w-12 h-12 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <metric.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                    {metric.value}
                  </div>
                  <div className="text-blue-200 text-sm group-hover:text-blue-100 transition-colors">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Processeur temps réel holographique */}
          <div>
            <div className="relative bg-gradient-to-br from-purple-950/60 to-blue-950/60 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-8 overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 300 300">
                  <defs>
                    <pattern id="processorGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <rect width="20" height="20" fill="none" stroke="#22d3ee" strokeWidth="0.5"/>
                      <circle cx="10" cy="10" r="0.5" fill="#22d3ee" opacity="0.8"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#processorGrid)" />
                </svg>
              </div>

              {/* Processeur central */}
              <div className="relative flex items-center justify-center mb-8">
                <div className="relative">
                  {/* Anneaux externes */}
                  <div className="w-32 h-32 border-2 border-blue-400/30 rounded-full animate-spin-slow"></div>
                  <div className="absolute inset-2 border border-cyan-400/20 rounded-full animate-spin-reverse"></div>
                  <div className="absolute inset-4 border border-purple-400/15 rounded-full animate-spin-slow"></div>
                  
                  {/* Cœur du processeur */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full flex items-center justify-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-300 rounded-full animate-pulse flex items-center justify-center">
                        <Cpu className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Points de données orbitaux */}
                  {[0, 1, 2, 3].map((index) => (
                    <div
                      key={index}
                      className="absolute w-3 h-3 bg-cyan-400 rounded-full animate-pulse"
                      style={{
                        top: `${50 + 35 * Math.cos((index * Math.PI) / 2 - Math.PI / 2)}%`,
                        left: `${50 + 35 * Math.sin((index * Math.PI) / 2 - Math.PI / 2)}%`,
                        animationDelay: `${index * 0.5}s`
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Status du processeur */}
              <div className="text-center">
                <div className="text-blue-300 font-medium text-lg mb-2">Real-Time Processing</div>
                <div className="flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
                </div>
              </div>

              {/* Connexions de données */}
              <div className="absolute inset-0 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 300 300">
                  <defs>
                    <linearGradient id="dataConnection" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3"/>
                    </linearGradient>
                  </defs>
                  <path 
                    d="M50,50 Q150,25 250,100 T200,250 Q100,275 50,200 T100,100" 
                    fill="none" 
                    stroke="url(#dataConnection)" 
                    strokeWidth="2"
                    className="animate-dash"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(180deg); }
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
          animation: float 5s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 15s linear infinite;
        }
        
        .animate-dash {
          animation: dash 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default TechnologySection;