"use client";

import React, { useEffect, useRef, useState } from 'react';
import { 
  Shield, 
  Database, 
  Users, 
  CreditCard, 
  Hospital, 
  FileText, 
  Lock,
  CheckCircle,
  ArrowRight,
  Globe,
  Cpu,
  Zap,
  Eye,
  Fingerprint,
  Scan,
  Network
} from 'lucide-react';

const EHRNationalSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeCard, setActiveCard] = useState(0);
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [systemStatus, setSystemStatus] = useState('SCANNING');
  const [securityLevel, setSecurityLevel] = useState(0);
  const sectionRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e:MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard(prev => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Animation de sécurité progressive
    const securityTimer = setInterval(() => {
      setSecurityLevel(prev => {
        if (prev >= 100) {
          setSystemStatus('SECURED');
          return 100;
        }
        if (prev >= 60) setSystemStatus('ENCRYPTING');
        if (prev >= 30) setSystemStatus('AUTHENTICATING');
        return prev + 5;
      });
    }, 100);

    return () => clearInterval(securityTimer);
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'Maximum Security',
      description: 'End-to-end encryption and biometric authentication to protect medical data',
      color: 'from-red-500 to-pink-400',
      glowColor: 'shadow-red-500/50'
    },
    {
      icon: Database,
      title: 'Unified Database',
      description: 'Centralization of all medical records with instant and secure access',
      color: 'from-blue-500 to-cyan-400',
      glowColor: 'shadow-blue-500/50'
    },
    {
      icon: Users,
      title: 'Interoperability',
      description: 'Compatible with all national and international health systems',
      color: 'from-green-500 to-emerald-400',
      glowColor: 'shadow-green-500/50'
    },
    {
      icon: Globe,
      title: 'Universal Access',
      description: 'Available anywhere in the country with a simple unique identifier',
      color: 'from-purple-500 to-violet-400',
      glowColor: 'shadow-purple-500/50'
    },
  ];

  const benefits = [
    'Reduction of medical errors by 85%',
    'Healthcare cost savings of 40%',
    'Improved quality of care',
    'Instant access to medical history',
    'Optimal coordination between professionals',
    'Prevention of medical fraud',
  ];

  const useCases = [
    {
      icon: Hospital,
      title: 'Hospitals & Clinics',
      description: 'Instant access to patient records for optimal treatment',
      color: '#ef4444'
    },
    {
      icon: FileText,
      title: 'Official Documents',
      description: 'Integration with identity cards, passports and civil documents',
      color: '#10b981'
    },
    {
      icon: CreditCard,
      title: 'Universal Health Card',
      description: 'A single card for all health services in the country',
      color: '#3b82f6'
    },
  ];

  const integrationDocs = [
    { icon: CreditCard, title: 'Identity Card', desc: 'Integrated medical ID', color: '#3b82f6' },
    { icon: FileText, title: 'Passport', desc: 'Emergency medical record', color: '#22d3ee' },
    { icon: Users, title: 'Social Security', desc: 'Direct EHR link', color: '#8b5cf6' },
    { icon: Hospital, title: 'Health Card 2.0', desc: 'Instant access', color: '#10b981' }
  ];

  const stats = [
    { value: 50, label: 'Million citizens', icon: Users },
    { value: 15000, label: 'Connected facilities', icon: Hospital },
    { value: 99, label: '% Uptime', icon: Zap },
    { value: 85, label: '% Errors prevented', icon: Shield }
  ];

  return (
    <section 
      ref={sectionRef}
      id="ehr-national" 
      className="relative py-20 bg-gradient-to-br from-blue-950 via-purple-950 to-blue-900 overflow-hidden"
    >
      {/* Background neural network avancé */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-5" viewBox="0 0 1200 800">
          <defs>
            <pattern id="advancedGrid" width="80" height="80" patternUnits="userSpaceOnUse">
              <rect width="80" height="80" fill="none" stroke="#60a5fa" strokeWidth="0.5" opacity="0.3"/>
              <circle cx="40" cy="40" r="2" fill="#60a5fa" opacity="0.6">
                <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite"/>
              </circle>
              <line x1="40" y1="40" x2="80" y2="20" stroke="#60a5fa" strokeWidth="1" opacity="0.2"/>
              <line x1="40" y1="40" x2="80" y2="60" stroke="#60a5fa" strokeWidth="1" opacity="0.2"/>
              <polygon points="40,35 45,40 40,45 35,40" fill="#22d3ee" opacity="0.4"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#advancedGrid)" />
        </svg>
      </div>

      {/* Particules de sécurité flottantes */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/40 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${4 + Math.random() * 3}s`
          }}
        />
      ))}

      {/* Champ de sécurité qui suit la souris */}
      <div
        className="fixed w-96 h-96 pointer-events-none z-10"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
          filter: 'blur(2px)'
        }}
      />

      {/* Anneaux de sécurité en arrière-plan */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 border border-blue-400/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-20 right-10 w-80 h-80 border border-cyan-400/20 rounded-full animate-spin-reverse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-blue-500/10 rounded-full animate-pulse" />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        {/* Header futuriste */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-3 bg-blue-950/50 backdrop-blur-lg border border-blue-400/30 rounded-full px-8 py-3 mb-8">
            <Shield className="w-5 h-5 text-blue-400 animate-pulse" />
            <span className="text-blue-300 font-medium tracking-wide">NATIONAL EHR SOLUTION</span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
            </div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-8 relative">
            <span className="text-white">Unified National</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Medical Records
            </span>
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-cyan-400/20 rounded-xl blur-xl opacity-60"></div>
          </h2>
          
          <p className="text-xl md:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
            A revolution in healthcare management: a unique identifier for all citizens, 
            integrated into all identity documents and official papers, like in the United States.
          </p>
        </div>

        {/* Interface principale de sécurité */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Hologramme de sécurité */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-blue-950/60 to-purple-950/60 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-8 overflow-hidden">
                {/* Background pattern de sécurité */}
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" viewBox="0 0 400 400">
                    <defs>
                      <pattern id="securityPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                        <circle cx="20" cy="20" r="1" fill="#60a5fa" opacity="0.5"/>
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#60a5fa" strokeWidth="0.5"/>
                        <rect x="15" y="15" width="10" height="10" fill="none" stroke="#22d3ee" strokeWidth="0.3"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#securityPattern)" />
                  </svg>
                </div>

                {/* Interface centrale */}
                <div className="relative bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-3xl p-6 border border-blue-400/20 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full animate-pulse ${
                        systemStatus === 'SECURED' ? 'bg-green-400' : 
                        systemStatus === 'ENCRYPTING' ? 'bg-yellow-400' : 
                        systemStatus === 'AUTHENTICATING' ? 'bg-blue-400' : 'bg-red-400'
                      }`}></div>
                      <span className="text-green-400 font-medium">Security Status: {systemStatus}</span>
                    </div>
                    <div className="text-blue-300 font-mono text-sm">ID: BN-2025-789456123</div>
                  </div>

                  {/* Carte d'identité holographique */}
                  <div className="relative bg-gradient-to-br from-blue-800/40 to-cyan-800/40 rounded-2xl p-6 border border-blue-400/30 mb-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="relative w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center">
                        <Fingerprint className="w-8 h-8 text-white" />
                        <div className="absolute inset-0 bg-white/10 rounded-full animate-pulse"></div>
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-lg">National Unique Identifier</h3>
                        <p className="text-blue-300 font-mono">BN-2025-789456123</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-blue-200 flex items-center space-x-2">
                          <Database className="w-4 h-4" />
                          <span>Integrated records</span>
                        </span>
                        <span className="text-cyan-400 font-bold">47 documents</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-blue-200 flex items-center space-x-2">
                          <Eye className="w-4 h-4" />
                          <span>Last accessed</span>
                        </span>
                        <span className="text-blue-300">2 hours ago</span>
                      </div>
                      
                      {/* Barre de sécurité progressive */}
                      <div className="mt-4">
                        <div className="flex justify-between text-xs mb-2">
                          <span className="text-blue-300">Security Level</span>
                          <span className="text-cyan-400 font-mono">{securityLevel}%</span>
                        </div>
                        <div className="w-full h-3 bg-blue-950/50 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-400 rounded-full transition-all duration-300 relative"
                            style={{ width: `${securityLevel}%` }}
                          >
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Métriques de sécurité */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-800/30 rounded-xl p-4 text-center backdrop-blur-sm border border-blue-400/20">
                      <Lock className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                      <div className="text-xl font-bold text-white">256-bit</div>
                      <div className="text-blue-300 text-sm">Encryption</div>
                    </div>
                    <div className="bg-blue-800/30 rounded-xl p-4 text-center backdrop-blur-sm border border-blue-400/20">
                      <Network className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <div className="text-xl font-bold text-white">24/7</div>
                      <div className="text-blue-300 text-sm">Availability</div>
                    </div>
                  </div>

                  {/* Scanner biométrique */}
                  <div className="absolute -top-6 -right-6 w-24 h-24">
                    <div className="absolute inset-0 border-2 border-blue-400/30 rounded-full animate-spin-slow"></div>
                    <div className="absolute inset-2 border border-cyan-400/20 rounded-full animate-spin-reverse"></div>
                    <div className="absolute inset-4 border border-green-300/10 rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Scan className="w-6 h-6 text-blue-400 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Image placeholder futuriste */}
                <div className="relative h-40 bg-gradient-to-br from-blue-800 to-cyan-600 rounded-2xl flex items-center justify-center overflow-hidden">
                  <div className="text-center text-white">
                    <Hospital className="w-12 h-12 mx-auto mb-2 opacity-60" />
                    <span className="text-sm opacity-80">National EHR System Interface</span>
                  </div>
                  <div className="absolute top-4 left-4 bg-green-500/90 backdrop-blur-sm rounded-lg px-3 py-2">
                    <span className="text-white text-sm font-medium">✓ Online</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Statistiques animées */}
            <div>
              <div 
                ref={statsRef}
                className="grid grid-cols-2 gap-6 mb-8"
              >
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="group relative bg-gradient-to-br from-blue-900/40 to-cyan-900/40 backdrop-blur-lg border border-blue-400/20 rounded-2xl p-6 hover:border-blue-400/40 transition-all duration-300 hover:scale-105 text-center"
                  >
                    <div className="relative mx-auto w-12 h-12 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-1">
                      {stat.value}{stat.label.includes('%') ? '%' : stat.value >= 1000 ? '+' : ''}
                    </div>
                    <div className="text-blue-200 text-sm group-hover:text-blue-100 transition-colors">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                  Real-Time <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Health Matrix</span>
                </h3>
                <p className="text-blue-200 mb-6">
                  Advanced analytics and monitoring for national healthcare infrastructure
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid Futuriste */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              A <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Next-Generation</span> Infrastructure
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative bg-gradient-to-br from-blue-950/50 to-purple-950/50 backdrop-blur-xl border rounded-2xl p-6 transition-all duration-500 hover:scale-105 cursor-pointer ${
                  activeCard === index 
                    ? 'border-blue-400/50 shadow-lg shadow-blue-500/25' 
                    : 'border-blue-400/20 hover:border-blue-400/40'
                }`}
                onMouseEnter={() => setActiveCard(index)}
              >
                <div className="text-center">
                  <div className={`relative mx-auto w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${feature.glowColor} shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
                    <div className="absolute inset-0 bg-white/10 rounded-2xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {feature.title}
                  </h4>
                  <p className="text-blue-200 text-sm leading-relaxed group-hover:text-blue-100 transition-colors">
                    {feature.description}
                  </p>
                </div>
                
                {/* Effet de scan */}
                {activeCard === index && (
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent -translate-x-full animate-scan"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Use Cases avec hologrammes */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Real-World <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Applications</span>
            </h3>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Discover how our EHR solution transforms the national healthcare ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-blue-950/60 to-purple-950/60 backdrop-blur-xl border border-blue-400/20 rounded-3xl overflow-hidden hover:border-blue-400/40 transition-all duration-300 hover:scale-105"
              >
                <div 
                  className="relative h-48 flex items-center justify-center overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${useCase.color}30, ${useCase.color}10)`
                  }}
                >
                  <div className="text-center text-white relative z-10">
                    <useCase.icon className="w-16 h-16 mx-auto mb-2 opacity-70" />
                    <span className="text-sm opacity-80">{useCase.title}</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-400/30"
                      style={{ backgroundColor: `${useCase.color}90` }}
                    >
                      <useCase.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  {/* Effet holographique */}
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 200 200">
                      <defs>
                        <pattern id={`holoPattern${index}`} width="20" height="20" patternUnits="userSpaceOnUse">
                          <line x1="0" y1="10" x2="20" y2="10" stroke={useCase.color} strokeWidth="0.5" opacity="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill={`url(#holoPattern${index})`} />
                    </svg>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {useCase.title}
                  </h4>
                  <p className="text-blue-200 leading-relaxed group-hover:text-blue-100 transition-colors">
                    {useCase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section avec interface avancée */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Interface holographique des bénéfices */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-cyan-950/60 to-blue-950/60 backdrop-blur-xl border border-cyan-400/30 rounded-3xl p-8 overflow-hidden">
              {/* Background holographique */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <defs>
                    <pattern id="benefitsPattern" width="50" height="50" patternUnits="userSpaceOnUse">
                      <circle cx="25" cy="25" r="1" fill="#22d3ee" opacity="0.7">
                        <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
                      </circle>
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#22d3ee" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#benefitsPattern)" />
                </svg>
              </div>

              <div className="relative text-center text-white">
                <Users className="w-20 h-20 mx-auto mb-4 opacity-60 text-cyan-400" />
                <h3 className="text-2xl font-semibold mb-2">Healthcare Professional Interface</h3>
                <p className="text-blue-200">Advanced EHR Technology in Action</p>
                
                {/* Indicateurs de performance */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-cyan-900/30 rounded-xl p-3 backdrop-blur-sm border border-cyan-400/20">
                    <div className="text-2xl font-bold text-cyan-400">85%</div>
                    <div className="text-cyan-200 text-xs">Error Reduction</div>
                  </div>
                  <div className="bg-blue-900/30 rounded-xl p-3 backdrop-blur-sm border border-blue-400/20">
                    <div className="text-2xl font-bold text-blue-400">40%</div>
                    <div className="text-blue-200 text-xs">Cost Savings</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm rounded-lg px-3 py-2">
                <span className="text-white text-sm font-medium">✓ Online</span>
              </div>
            </div>
          </div>

          {/* Contenu des bénéfices */}
          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Measurable <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Benefits</span>
            </h3>
            <p className="text-xl text-blue-200 mb-8 leading-relaxed">
              Our national EHR solution generates concrete and measurable results 
              for the entire healthcare system.
            </p>
            
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3 group">
                  <div className="relative">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <div className="absolute inset-0 bg-green-400/20 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <span className="text-blue-200 group-hover:text-blue-100 transition-colors">{benefit}</span>
                </div>
              ))}
            </div>
            
            <button className="group relative bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-blue-700 hover:to-cyan-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25">
              <span className="relative z-10 flex items-center space-x-2">
                <span>Discover details</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300"></div>
            </button>
          </div>
        </div>

        {/* Integration Showcase Futuriste */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-400/10 rounded-3xl blur-xl"></div>
          <div className="relative bg-gradient-to-br from-blue-950/60 to-purple-950/60 backdrop-blur-xl border border-blue-400/30 rounded-3xl p-12 overflow-hidden">
            {/* Background pattern d'intégration */}
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" viewBox="0 0 800 600">
                <defs>
                  <pattern id="integrationPattern" width="60" height="60" patternUnits="userSpaceOnUse">
                    <polygon points="30,5 50,20 50,40 30,55 10,40 10,20" fill="none" stroke="#60a5fa" strokeWidth="1"/>
                    <circle cx="30" cy="30" r="2" fill="#22d3ee" opacity="0.6">
                      <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite"/>
                    </circle>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#integrationPattern)" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Integration with <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Official Documents</span>
                </h3>
                <p className="text-blue-200 max-w-2xl mx-auto text-lg">
                  Like in the United States, the unique identifier is integrated into all official documents
                </p>
              </div>
              
              <div className="grid md:grid-cols-4 gap-6">
                {integrationDocs.map((doc, index) => (
                  <div
                    key={index}
                    className="group relative bg-gradient-to-br from-blue-900/40 to-cyan-900/40 backdrop-blur-lg border border-blue-400/20 rounded-2xl p-6 hover:border-blue-400/40 transition-all duration-300 hover:scale-105 text-center"
                  >
                    <div className="relative mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg"
                         style={{ backgroundColor: `${doc.color}20` }}>
                      <doc.icon className="w-8 h-8" style={{ color: doc.color }} />
                      <div className="absolute inset-0 rounded-2xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                           style={{ backgroundColor: `${doc.color}10` }}></div>
                    </div>
                    <h4 className="font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                      {doc.title}
                    </h4>
                    <p className="text-blue-200 text-sm group-hover:text-blue-100 transition-colors">
                      {doc.desc}
                    </p>
                    
                    {/* Connexions entre les cartes */}
                    {index < integrationDocs.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-blue-400/50 to-transparent"></div>
                    )}
                  </div>
                ))}
              </div>

              {/* Connections network visualization */}
              <div className="mt-12 relative h-32">
                <svg className="w-full h-full" viewBox="0 0 800 120">
                  <defs>
                    <linearGradient id="connectionGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.3"/>
                    </linearGradient>
                    <linearGradient id="connectionGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3"/>
                    </linearGradient>
                  </defs>
                  
                  {/* Connexions centrales */}
                  <path 
                    d="M100,60 Q250,20 400,60 T700,60" 
                    fill="none" 
                    stroke="url(#connectionGrad1)" 
                    strokeWidth="2"
                    className="animate-dash"
                  />
                  <path 
                    d="M100,60 Q250,100 400,60 T700,60" 
                    fill="none" 
                    stroke="url(#connectionGrad2)" 
                    strokeWidth="2"
                    className="animate-dash"
                    style={{ animationDelay: '1s' }}
                  />
                  
                  {/* Nodes de connexion */}
                  {[100, 300, 500, 700].map((x, index) => (
                    <circle 
                      key={index}
                      cx={x} 
                      cy="60" 
                      r="4" 
                      fill={integrationDocs[index]?.color || '#3b82f6'}
                      opacity="0.8"
                    >
                      <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" begin={`${index * 0.5}s`}/>
                    </circle>
                  ))}
                </svg>
              </div>

              {/* Status central du système */}
              <div className="text-center mt-8">
                <div className="inline-flex items-center space-x-3 bg-blue-950/50 backdrop-blur-sm border border-blue-400/30 rounded-full px-6 py-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400 font-medium">All Systems Integrated</span>
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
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
          animation: float 4s ease-in-out infinite;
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

export default EHRNationalSection;