'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { 
  Shield, 
  Link2, 
  Database, 
  Users, 
  Lock,
  CheckCircle,
  ArrowRight,
  Zap,
  FileCheck,
  Eye,
  Network,
  Cpu,
  TrendingUp,
  Clock,
  Award
} from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export const BlockchainSection = () => {
  const [activeTab, setActiveTab] = useState(0)
  const networkRef = useRef<HTMLDivElement>(null)
  const transactionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Blockchain network animation
    if (networkRef.current) {
      const nodes = networkRef.current.querySelectorAll('.blockchain-node')
      nodes.forEach((node, index) => {
        gsap.to(node, {
          scale: 1.1,
          duration: 2,
          delay: index * 0.3,
          yoyo: true,
          repeat: -1,
          ease: 'power2.inOut',
        })
      })
    }

    // Transaction animation
    if (transactionRef.current) {
      gsap.to('.transaction-flow', {
        x: '100%',
        duration: 3,
        repeat: -1,
        ease: 'none',
      })
    }
  }, [])

  const blockchainFeatures = [
    {
      icon: Shield,
      title: 'Unbreakable Security',
      description: 'Advanced cryptography and distributed consensus for maximum medical data security',
      color: 'from-blue-600 to-blue-700',
    },
    {
      icon: Eye,
      title: 'Complete Traceability',
      description: 'Complete audit trail of all modifications and access to medical records',
      color: 'from-cyan-400 to-cyan-500',
    },
    {
      icon: Users,
      title: 'Decentralization',
      description: 'Distributed network with no single point of failure, controlled by medical consortium',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Lock,
      title: 'Advanced Privacy',
      description: 'Granular access control with end-to-end encryption and zero-knowledge proofs',
      color: 'from-purple-600 to-blue-600',
    },
  ]

  const integrationPoints = [
    {
      title: 'National EHR',
      description: 'Secure and immutable storage of national medical records',
      icon: FileCheck,
      benefits: ['Data integrity', 'Automatic audit', 'Controlled access'],
    },
    {
      title: 'Digital Identity',
      description: 'Decentralized identity management and biometric authentication',
      icon: Shield,
      benefits: ['Self-sovereignty', 'Strong authentication', 'Privacy'],
    },
    {
      title: 'Medical Supply Chain',
      description: 'Complete traceability of medicines and medical devices',
      icon: Network,
      benefits: ['Anti-counterfeiting', 'Origin traceability', 'Regulatory compliance'],
    },
    {
      title: 'Medical Research',
      description: 'Secure data sharing for research while preserving confidentiality',
      icon: TrendingUp,
      benefits: ['Anonymized data', 'Granular consent', 'Secure collaboration'],
    },
  ]

  const technicalSpecs = [
    { label: 'Consensus', value: 'PBFT + Raft', icon: Cpu },
    { label: 'Throughput', value: '10,000+ TPS', icon: Zap },
    { label: 'Latency', value: '< 100ms', icon: Clock },
    { label: 'Availability', value: '99.99%', icon: Award },
  ]

  const useCases = [
    {
      title: 'University Hospital',
      description: 'Complete implementation with 50,000 patients',
      image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      results: ['99.9% uptime', '40% fraud reduction', '60% efficiency gain'],
    },
    {
      title: 'Inter-hospital Network',
      description: 'Consortium of 25 connected facilities',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      results: ['Instant sharing', 'Complete audit', 'GDPR compliance'],
    },
    {
      title: 'Pharmacovigilance',
      description: 'Real-time monitoring of adverse effects',
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      results: ['Early detection', 'Rapid response', 'Patient safety'],
    },
  ]

  const tabs = [
    { id: 0, name: 'Architecture', icon: Network },
    { id: 1, name: 'Security', icon: Shield },
    { id: 2, name: 'Performance', icon: Zap },
    { id: 3, name: 'Governance', icon: Users },
  ]

  return (
    <section id="blockchain" className="py-20 bg-gradient-to-br from-blue-950 via-purple-950 to-blue-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 border border-purple-400 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
        <div className="absolute bottom-20 right-20 w-80 h-80 border border-blue-400 rounded-full animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-cyan-400 rounded-full animate-pulse" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-4 py-2 bg-purple-600/20 rounded-full border border-purple-500/30 mb-6">
            <Link2 className="w-4 h-4 text-purple-400 mr-2" />
            <span className="text-purple-300 text-sm font-medium">Hyperledger Fabric</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Blockchain</span> Healthcare
            <br />
            <span className="text-white">Next Generation</span>
          </h2>
          <p className="text-xl md:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
            Hyperledger Fabric at the core of all our solutions: unbreakable security, 
            complete traceability and distributed trust for the healthcare ecosystem.
          </p>
        </ScrollReveal>

        {/* Network Visualization */}
        <ScrollReveal className="mb-20">
          <Card className="card-gradient glow p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                <span className="gradient-text">Hyperledger Fabric</span> Network
              </h3>
              <p className="text-blue-200">Distributed and secure architecture</p>
            </div>
            
            <div ref={networkRef} className="relative h-64 flex items-center justify-center">
              {/* Central Node */}
              <div className="blockchain-node absolute w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
                <Database className="w-8 h-8 text-white" />
              </div>
              
              {/* Surrounding Nodes */}
              {[0, 1, 2, 3, 4, 5].map((index) => {
                const angle = (index * 60) * (Math.PI / 180)
                const radius = 120
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius
                
                return (
                  <div
                    key={index}
                    className="blockchain-node absolute w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center shadow-xl"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                    }}
                  >
                    <Network className="w-6 h-6 text-white" />
                  </div>
                )
              })}
              
              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {[0, 1, 2, 3, 4, 5].map((index) => {
                  const angle = (index * 60) * (Math.PI / 180)
                  const radius = 120
                  const x = Math.cos(angle) * radius + 128
                  const y = Math.sin(angle) * radius + 128
                  
                  return (
                    <line
                      key={index}
                      x1="128"
                      y1="128"
                      x2={x}
                      y2={y}
                      stroke="url(#gradient)"
                      strokeWidth="2"
                      className="animate-pulse"
                    />
                  )
                })}
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            <div className="grid grid-cols-4 gap-4 mt-8">
              {technicalSpecs.map((spec, index) => (
                <div key={index} className="text-center">
                  <spec.icon className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold gradient-text">{spec.value}</div>
                  <div className="text-blue-300 text-sm">{spec.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </ScrollReveal>

        {/* Features Grid */}
        <ScrollReveal className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              <span className="gradient-text">Hyperledger Fabric</span> Advantages
            </h3>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              An enterprise blockchain designed specifically for critical healthcare use cases
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {blockchainFeatures.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <Card className="card-gradient hover:glow transition-all duration-300 h-full group">
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-blue-300 mb-3">
                      {feature.title}
                    </h4>
                    <p className="text-blue-200 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        {/* Integration Points */}
        <div className="mb-20">
          <ScrollReveal className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              <span className="gradient-text">Cross-Platform</span> Integration
            </h3>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Hyperledger Fabric integrated across all our solutions for maximum security and traceability
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {integrationPoints.map((point, index) => (
              <ScrollReveal key={index} delay={index * 0.2}>
                <Card className="card-gradient hover:glow transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                        <point.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-blue-300">{point.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-blue-200 mb-4 leading-relaxed">
                      {point.description}
                    </p>
                    <div className="space-y-2">
                      {point.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span className="text-blue-200 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Technical Deep Dive */}
        <div className="mb-20">
          <ScrollReveal className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Technical <span className="gradient-text">Architecture</span>
            </h3>
          </ScrollReveal>

          <Card className="card-gradient glow">
            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center border-b border-blue-700/30 p-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 mx-2 mb-2 ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-blue-300 hover:text-white hover:bg-blue-700/30'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-8">
              {activeTab === 0 && (
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h4 className="text-2xl font-bold text-blue-300 mb-4">Modular Architecture</h4>
                    <ul className="space-y-3">
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Orderers: PBFT consensus tolerant to Byzantine faults</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Peers: Distributed validation and storage</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Chaincodes: Smart contracts for business logic</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-blue-200">Channels: Data isolation by organization</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative">
                    <Image
                      src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      alt="Blockchain Architecture"
                      width={400}
                      height={300}
                      className="rounded-lg object-cover"
                    />
                  </div>
                </div>
              )}

              {activeTab === 1 && (
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h4 className="text-2xl font-bold text-blue-300 mb-4">Multi-layer Security</h4>
                    <ul className="space-y-3">
                      <li className="flex items-center space-x-3">
                        <Shield className="w-5 h-5 text-blue-400" />
                        <span className="text-blue-200">AES-256 encryption for data at rest</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <Shield className="w-5 h-5 text-blue-400" />
                        <span className="text-blue-200">TLS 1.3 for communications</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <Shield className="w-5 h-5 text-blue-400" />
                        <span className="text-blue-200">PKI with HSM for key management</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <Shield className="w-5 h-5 text-blue-400" />
                        <span className="text-blue-200">Attribute-based access control (ABAC)</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative">
                    <Image
                      src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      alt="Blockchain Security"
                      width={400}
                      height={300}
                      className="rounded-lg object-cover"
                    />
                  </div>
                </div>
              )}

              {activeTab === 2 && (
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h4 className="text-2xl font-bold text-blue-300 mb-4">Optimized Performance</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center bg-blue-800/30 rounded-lg p-4">
                        <div className="text-3xl font-bold text-cyan-400">10,000+</div>
                        <div className="text-blue-300 text-sm">Max TPS</div>
                      </div>
                      <div className="text-center bg-blue-800/30 rounded-lg p-4">
                        <div className="text-3xl font-bold text-blue-400">50ms</div>
                        <div className="text-blue-300 text-sm">Avg. Latency</div>
                      </div>
                      <div className="text-center bg-blue-800/30 rounded-lg p-4">
                        <div className="text-3xl font-bold text-green-400">99.99%</div>
                        <div className="text-blue-300 text-sm">Availability</div>
                      </div>
                      <div className="text-center bg-blue-800/30 rounded-lg p-4">
                        <div className="text-3xl font-bold text-purple-400">1M+</div>
                        <div className="text-blue-300 text-sm">Transactions/day</div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <Image
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      alt="Blockchain Performance"
                      width={400}
                      height={300}
                      className="rounded-lg object-cover"
                    />
                  </div>
                </div>
              )}

              {activeTab === 3 && (
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h4 className="text-2xl font-bold text-blue-300 mb-4">Distributed Governance</h4>
                    <ul className="space-y-3">
                      <li className="flex items-center space-x-3">
                        <Users className="w-5 h-5 text-cyan-400" />
                        <span className="text-blue-200">Multi-organization consortium</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <Users className="w-5 h-5 text-cyan-400" />
                        <span className="text-blue-200">Configurable consensus policies</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <Users className="w-5 h-5 text-cyan-400" />
                        <span className="text-blue-200">Decentralized identity management</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <Users className="w-5 h-5 text-cyan-400" />
                        <span className="text-blue-200">Automated audit and compliance</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative">
                    <Image
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      alt="Blockchain Governance"
                      width={400}
                      height={300}
                      className="rounded-lg object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Use Cases */}
        <div className="mb-20">
          <ScrollReveal className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Real <span className="gradient-text">Use Cases</span>
            </h3>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Successful deployments of our Hyperledger Fabric blockchain in the healthcare ecosystem
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <ScrollReveal key={index} delay={index * 0.2}>
                <Card className="card-gradient hover:glow transition-all duration-300 overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={useCase.image}
                      alt={useCase.title}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent" />
                    <div className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm rounded-lg px-2 py-1">
                      <span className="text-white text-xs font-medium">✓ Active</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-blue-300 mb-3">
                      {useCase.title}
                    </h4>
                    <p className="text-blue-200 mb-4 leading-relaxed">
                      {useCase.description}
                    </p>
                    <div className="space-y-2">
                      {useCase.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span className="text-blue-200 text-sm">{result}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* CTA */}
        <ScrollReveal className="text-center">
          <Card className="card-gradient glow p-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Revolutionize your Infrastructure?
            </h3>
            <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
              Discover how Hyperledger Fabric can transform your healthcare organization 
              with unmatched security, traceability and trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="default" 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white hover:from-blue-700 hover:to-cyan-500 shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 border-0"
              >
                Request a Demo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white">
                Technical Documentation
              </Button>
            </div>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  )
}