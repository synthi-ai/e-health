"use client";

import React, { useEffect, useRef, useState } from 'react';
import { 
  Rocket, 
  Heart, 
  Globe2, 
  ArrowRight, 
  Database, 
  Brain, 
  Shield, 
  Stethoscope,
  Satellite,
  Activity,
  Zap,
  Users,
  FileText,
  Monitor,
  Wifi,
  Lock
} from 'lucide-react';

const SolutionsSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeSolution, setActiveSolution] = useState(0);
  const [dataFlow, setDataFlow] = useState(0);
  const [systemMetrics, setSystemMetrics] = useState({
    ehr: 87,
    ai: 94,
    telemedicine: 91,
    blockchain: 96
  });
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e:MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSolution(prev => (prev + 1) % 6);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const flowInterval = setInterval(() => {
      setDataFlow(prev => (prev + 1) % 100);
    }, 100);
    return () => clearInterval(flowInterval);
  }, []);

  useEffect(() => {
    const metricsInterval = setInterval(() => {
      setSystemMetrics(prev => ({
        ehr: Math.min(100, prev.ehr + Math.random() * 2 - 1),
        ai: Math.min(100, prev.ai + Math.random() * 2 - 1),
        telemedicine: Math.min(100, prev.telemedicine + Math.random() * 2 - 1),
        blockchain: Math.min(100, prev.blockchain + Math.random() * 2 - 1)
      }));
    }, 2000);
    return () => clearInterval(metricsInterval);
  }, []);

  const solutions = [
    {
      icon: Database,
      title: 'EHR National System',
      description: 'Unified national medical records with unique identifier integration into all official documents.',
      color: 'from-blue-600 to-cyan-500',
      glowColor: 'shadow-blue-500/50',
      features: ['Real-time Access', 'Blockchain Security', '256-bit Encryption', 'Multi-platform'],
      metrics: { performance: 98, security: 100, accessibility: 95 }
    },
    {
      icon: Brain,
      title: 'AI Diagnostic Engine',
      description: 'Advanced AI-powered diagnostic system integrating 500+ health data points for accurate analysis.',
      color: 'from-purple-600 to-violet-500',
      glowColor: 'shadow-purple-500/50',
      features: ['Machine Learning', 'Pattern Recognition', 'Predictive Analysis', 'Deep Learning'],
      metrics: { performance: 96, security: 94, accessibility: 92 }
    },
    {
      icon: Stethoscope,
      title: 'Telemedicine Platform',
      description: 'Real-time multi-modal data for remote healthcare delivery and proactive personalized care.',
      color: 'from-green-600 to-emerald-500',
      glowColor: 'shadow-green-500/50',
      features: ['Remote Monitoring', '24/7 Support', 'HD Video Calls', 'IoT Integration'],
      metrics: { performance: 91, security: 89, accessibility: 97 }
    },
    {
      icon: Rocket,
      title: 'Space Medicine',
      description: 'Advanced healthcare solutions for astronauts during deep space missions and extreme environments.',
      color: 'from-orange-600 to-red-500',
      glowColor: 'shadow-orange-500/50',
      features: ['Zero Gravity Care', 'Radiation Monitoring', 'Life Support', 'Emergency Protocols'],
      metrics: { performance: 89, security: 92, accessibility: 85 }
    },
    {
      icon: Heart,
      title: 'Preventive Care AI',
      description: 'Proactive health monitoring to prevent diseases before they occur using predictive analytics.',
      color: 'from-pink-600 to-rose-500',
      glowColor: 'shadow-pink-500/50',
      features: ['Early Detection', 'Risk Assessment', 'Lifestyle Tracking', 'Genetic Analysis'],
      metrics: { performance: 94, security: 96, accessibility: 93 }
    },
    {
      icon: Globe2,
      title: 'Global Health Network',
      description: 'Addressing health disparities worldwide through innovative technology and universal access.',
      color: 'from-cyan-600 to-teal-500',
      glowColor: 'shadow-cyan-500/50',
      features: ['Global Reach', 'Multi-language', 'Cultural Adaptation', 'Resource Optimization'],
      metrics: { performance: 88, security: 91, accessibility: 99 }
    },
  ];

  const techStack = [
    { icon: Database, name: 'EHR Database', status: 'Operational', color: '#3b82f6' },
    { icon: Brain, name: 'AI Engine', status: 'Learning', color: '#8b5cf6' },
    { icon: Shield, name: 'Security Layer', status: 'Protected', color: '#10b981' },
    { icon: Satellite, name: 'Cloud Network', status: 'Connected', color: '#f59e0b' },
    { icon: Activity, name: 'Monitoring', status: 'Active', color: '#ef4444' },
    { icon: Lock, name: 'Encryption', status: 'Secured', color: '#06b6d4' }
  ];

  const globalMetrics = [
    { label: 'Active Patients', value: '2.3M+', icon: Users, growth: '+12%' },
    { label: 'Healthcare Facilities', value: '15.7K', icon: Monitor, growth: '+8%' },
    { label: 'Data Points/Day', value: '500M+', icon: Activity, growth: '+25%' },
    { label: 'Countries Served', value: '47', icon: Globe2, growth: '+5%' }
  ];

  return (
    <section 
      ref={sectionRef}
      id="solutions" 
      className="relative py-20 bg-gradient-to-br from-blue-950 via-purple-950 to-blue-900 overflow-hidden"
    >
      {/* Background neural network avancé */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-5" viewBox="0 0 1200 800">
          <defs>
            <pattern id="solutionsNetwork" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="2" fill="#60a5fa" opacity="0.6">
                <animate attributeName="opacity" values="0.6;1;0.6" dur="4s" repeatCount="indefinite"/>
              </circle>
              <line x1="50" y1="50" x2="100" y2="25" stroke="#60a5fa" strokeWidth="1" opacity="0.3"/>
              <line x1="50" y1="50" x2="100" y2="75" stroke="#60a5fa" strokeWidth="1" opacity="0.3"/>
              <line x1="50" y1="50" x2="25" y2="0" stroke="#22d3ee" strokeWidth="1" opacity="0.2"/>
              <line x1="50" y1="50" x2="75" y2="100" stroke="#22d3ee" strokeWidth="1" opacity="0.2"/>
              <polygon points="48,48 52,48 52,52 48,52" fill="#8b5cf6" opacity="0.4"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#solutionsNetwork)" />
        </svg>
      </div>

      {/* Particules de données flottantes */}
      {Array.from({ length: 35 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/40 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${5 + Math.random() * 4}s`
          }}
        />
      ))}

      {/* Champ énergétique qui suit la souris */}
      <div
        className="fixed w-96 h-96 pointer-events-none z-10"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
          filter: 'blur(2px)'
        }}
      />

      <div className="container mx-auto px-6 relative z-20">
        {/* Header futuriste */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-3 bg-blue-950/50 backdrop-blur-lg border border-blue-400/30 rounded-full px-8 py-3 mb-8">
            <Zap className="w-5 h-5 text-blue-400 animate-pulse" />
            <span className="text-blue-300 font-medium tracking-wide">HEALTHCARE SOLUTIONS</span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
            </div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-8 relative">
            <span className="bg-gradient-to-r from-blue-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              Our Solutions
            </span>
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-purple-400/20 rounded-xl blur-xl opacity-60"></div>
          </h2>
          
          <div className="relative w-32 h-1 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-400 rounded-full"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-400 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Dashboard de métriques globales */}
        <div className="mb-20">
          <div className="relative bg-gradient-to-br from-blue-950/60 to-purple-950/60 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-8 overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 800 200">
                <defs>
                  <pattern id="dashboardPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                    <rect width="40" height="40" fill="none" stroke="#60a5fa" strokeWidth="0.5" opacity="0.3"/>
                    <circle cx="20" cy="20" r="1" fill="#8b5cf6" opacity="0.6"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dashboardPattern)" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Global Healthcare <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Intelligence</span>
                </h3>
                <p className="text-blue-200">Real-time metrics from our healthcare solutions worldwide</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {globalMetrics.map((metric, index) => (
                  <div
                    key={index}
                    className="group relative bg-gradient-to-br from-blue-900/40 to-purple-900/40 backdrop-blur-lg border border-blue-400/20 rounded-2xl p-6 hover:border-blue-400/40 transition-all duration-300 hover:scale-105 text-center"
                  >
                    <div className="relative mx-auto w-12 h-12 bg-gradient-to-br from-blue-600/20 to-purple-500/20 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <metric.icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                      {metric.value}
                    </div>
                    <div className="text-blue-200 text-sm mb-2 group-hover:text-blue-100 transition-colors">
                      {metric.label}
                    </div>
                    <div className="text-green-400 text-xs font-medium">
                      {metric.growth}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Grille de solutions avec hologrammes */}
        <div className="mb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className={`group relative bg-gradient-to-br from-blue-950/60 to-purple-950/60 backdrop-blur-xl border rounded-3xl overflow-hidden transition-all duration-500 hover:scale-105 cursor-pointer ${
                  activeSolution === index 
                    ? 'border-blue-400/50 shadow-lg shadow-blue-500/25' 
                    : 'border-blue-400/20 hover:border-blue-400/40'
                }`}
                onMouseEnter={() => setActiveSolution(index)}
              >
                {/* Background pattern unique */}
                <div className="absolute inset-0 opacity-5">
                  <svg className="w-full h-full" viewBox="0 0 300 400">
                    <defs>
                      <pattern id={`pattern${index}`} width="30" height="30" patternUnits="userSpaceOnUse">
                        <circle cx="15" cy="15" r="1" fill="#60a5fa" opacity="0.7"/>
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#60a5fa" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#pattern${index})`} />
                  </svg>
                </div>

                <div className="relative z-10 p-8">
                  {/* Header avec icône */}
                  <div className="mb-6">
                    <div className={`relative w-16 h-16 bg-gradient-to-r ${solution.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${solution.glowColor} shadow-lg`}>
                      <solution.icon className="w-8 h-8 text-white" />
                      <div className="absolute inset-0 bg-white/10 rounded-2xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                      {solution.title}
                    </h3>
                    <p className="text-blue-200 leading-relaxed group-hover:text-blue-100 transition-colors">
                      {solution.description}
                    </p>
                  </div>

                  {/* Features list */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-blue-300 mb-3 uppercase tracking-wide">Key Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {solution.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center space-x-2">
                          <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                          <span className="text-blue-200 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Métriques de performance */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-blue-300 mb-3 uppercase tracking-wide">Performance</h4>
                    <div className="space-y-2">
                      {Object.entries(solution.metrics).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between">
                          <span className="text-blue-200 text-sm capitalize">{key}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-16 h-1 bg-blue-950/50 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full transition-all duration-1000"
                                style={{ width: `${value}%` }}
                              ></div>
                            </div>
                            <span className="text-cyan-400 text-xs font-mono">{value}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="flex items-center text-cyan-400 hover:text-cyan-300 font-medium group-hover:translate-x-2 transition-all duration-300 cursor-pointer">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>

                {/* Effet de scan actif */}
                {activeSolution === index && (
                  <div className="absolute inset-0 rounded-3xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent -translate-x-full animate-scan"></div>
                  </div>
                )}

                {/* Orbital indicator */}
                <div className="absolute -top-4 -right-4 w-8 h-8">
                  <div className="absolute inset-0 border border-blue-400/30 rounded-full animate-spin-slow"></div>
                  <div className="absolute inset-1 border border-cyan-400/20 rounded-full animate-spin-reverse"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Visualization */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Technology <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Infrastructure</span>
            </h3>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Our comprehensive tech stack powering next-generation healthcare solutions
            </p>
          </div>

          <div className="relative bg-gradient-to-br from-purple-950/60 to-blue-950/60 backdrop-blur-xl border border-purple-400/30 rounded-3xl p-8 overflow-hidden">
            {/* Background pattern tech */}
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" viewBox="0 0 600 400">
                <defs>
                  <pattern id="techPattern" width="50" height="50" patternUnits="userSpaceOnUse">
                    <polygon points="25,5 45,20 45,30 25,45 5,30 5,20" fill="none" stroke="#8b5cf6" strokeWidth="1"/>
                    <circle cx="25" cy="25" r="2" fill="#22d3ee" opacity="0.6">
                      <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite"/>
                    </circle>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#techPattern)" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
                {techStack.map((tech, index) => (
                  <div
                    key={index}
                    className="group relative bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-lg border border-purple-400/20 rounded-2xl p-6 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 text-center"
                  >
                    <div 
                      className="relative mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${tech.color}20` }}
                    >
                      <tech.icon className="w-6 h-6" style={{ color: tech.color }} />
                      <div 
                        className="absolute inset-0 rounded-xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ backgroundColor: `${tech.color}10` }}
                      ></div>
                    </div>
                    <h4 className="font-semibold text-white text-sm mb-1 group-hover:text-purple-300 transition-colors">
                      {tech.name}
                    </h4>
                    <p className="text-xs mb-2" style={{ color: tech.color }}>
                      {tech.status}
                    </p>
                    <div className="w-full h-1 bg-purple-950/50 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ 
                          width: '100%',
                          background: `linear-gradient(90deg, ${tech.color}80, ${tech.color}40)`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Connexions entre les composants */}
              <div className="mt-8 relative h-24">
                <svg className="w-full h-full" viewBox="0 0 800 100">
                  <defs>
                    <linearGradient id="techConnection1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.3"/>
                    </linearGradient>
                    <linearGradient id="techConnection2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3"/>
                    </linearGradient>
                  </defs>
                  
                  {/* Connexions principales */}
                  <path 
                    d="M50,50 Q200,20 400,50 T750,50" 
                    fill="none" 
                    stroke="url(#techConnection1)" 
                    strokeWidth="2"
                    className="animate-dash"
                  />
                  <path 
                    d="M50,50 Q200,80 400,50 T750,50" 
                    fill="none" 
                    stroke="url(#techConnection2)" 
                    strokeWidth="2"
                    className="animate-dash"
                    style={{ animationDelay: '1.5s' }}
                  />
                  
                  {/* Nodes de connexion */}
                  {techStack.map((_, index) => (
                    <circle 
                      key={index}
                      cx={50 + (index * 130)} 
                      cy="50" 
                      r="3" 
                      fill={techStack[index].color}
                      opacity="0.8"
                    >
                      <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" begin={`${index * 0.3}s`}/>
                    </circle>
                  ))}
                </svg>
              </div>

              {/* Data flow indicator */}
              <div className="text-center mt-6">
                <div className="inline-flex items-center space-x-3 bg-purple-950/50 backdrop-blur-sm border border-purple-400/30 rounded-full px-6 py-3">
                  <Wifi className="w-4 h-4 text-purple-400 animate-pulse" />
                  <span className="text-purple-300 font-medium">Data Flow Active</span>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="relative bg-gradient-to-br from-blue-950/60 to-purple-950/60 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-12 overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Transform <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Healthcare?</span>
              </h3>
              <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
                Join thousands of healthcare providers already using our cutting-edge solutions
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <button className="group relative bg-gradient-to-r from-blue-600 to-purple-400 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-blue-700 hover:to-purple-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25">
                  <span className="relative z-10 flex items-center space-x-2">
                    <span>Get Started Today</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300"></div>
                </button>
                
                <button className="group relative border-2 border-purple-400 text-purple-300 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-purple-600/20 hover:text-white transition-all duration-300 hover:scale-105 backdrop-blur-sm">
                  <span className="relative z-10 flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>View Documentation</span>
                  </span>
                </button>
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
        
        @keyframes scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 20s linear infinite;
        }
        
        .animate-dash {
          animation: dash 4s ease-in-out infinite;
        }
        
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default SolutionsSection;