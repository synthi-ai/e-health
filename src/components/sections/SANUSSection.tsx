"use client";

import { Server, Link2, Database, Zap, Clock, Shield, Activity } from 'lucide-react';

const sanusComponents = [
  {
    icon: Server,
    name: 'SANUS-Core',
    description: 'Event Backbone national : ingestion, routage et persistance des \u00e9v\u00e9nements m\u00e9dicaux canoniques.',
  },
  {
    icon: Link2,
    name: 'SANUS-Link',
    description: 'Couche d\u2019int\u00e9gration FHIR R4/R5 : connecteurs HL7, adaptateurs legacy, API Gateway.',
  },
  {
    icon: Database,
    name: 'SANUS-Data',
    description: 'Stockage distribu\u00e9 : Event Store (append-only), FHIR Server, Data Lake analytique.',
  },
];

const metrics = [
  { value: '10,000+', label: 'TPS', icon: Zap },
  { value: '< 100ms', label: 'Latency', icon: Clock },
  { value: '99.99%', label: 'Uptime', icon: Shield },
  { value: '500M+', label: 'Events/day', icon: Activity },
];

const canonicalEvent = `{
  "eventType": "ObservationRecorded",
  "issuerDID": "did:indy:medecin-id",
  "subjectDID": "did:indy:patient-id",
  "payload": {
    "type": "BloodPressure",
    "value": "120/80",
    "unit": "mmHg"
  },
  "signature": "Ed25519:base64-proof...",
  "blockchainAnchor": "fabric-tx-hash"
}`;

const SANUSSection = () => {
  return (
    <section id="sanus" className="section-muted py-24 lg:py-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto animate-fade-in-up">
          <p className="eyebrow mb-4">SANUS &mdash; Le Noyau Technique</p>
          <h2 className="heading-display mb-6">
            L&apos;Event Backbone{' '}
            <span className="text-gradient">National</span>
          </h2>
          <p className="text-lg text-blue-200/70 leading-relaxed">
            Chaque acte m\u00e9dical devient un \u00e9v\u00e9nement canonique sign\u00e9,
            rout\u00e9 et ancr\u00e9 dans la blockchain. SANUS est le syst\u00e8me nerveux de la plateforme.
          </p>
        </div>

        {/* Split Layout: Description + Code */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left: 3 components */}
          <div className="animate-fade-in-up">
            <h3 className="text-2xl font-bold text-white mb-8">
              Trois composants,{' '}
              <span className="text-gradient">une mission</span>
            </h3>
            <div className="space-y-6">
              {sanusComponents.map((comp, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                    <comp.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{comp.name}</h4>
                    <p className="text-blue-200/60 text-sm leading-relaxed">
                      {comp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Code Block */}
          <div className="animate-fade-in-up delay-200">
            <div className="code-block">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/[0.06]">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-3 text-xs text-blue-200/40 font-mono">canonical-event.json</span>
              </div>
              <pre className="text-sm leading-relaxed overflow-x-auto">
                <code className="text-blue-200/80">
                  {canonicalEvent.split('\n').map((line, i) => (
                    <span key={i} className="block">
                      <span className="text-blue-200/20 select-none mr-4 inline-block w-5 text-right">{i + 1}</span>
                      {line.includes('"eventType"') || line.includes('"issuerDID"') || line.includes('"subjectDID"') || line.includes('"signature"') || line.includes('"blockchainAnchor"') || line.includes('"payload"') || line.includes('"type"') || line.includes('"value"') || line.includes('"unit"')
                        ? <>
                            <span className="text-cyan-400">{line.split(':')[0]}</span>
                            <span className="text-blue-200/40">:</span>
                            <span className="text-emerald-400">{line.split(':').slice(1).join(':')}</span>
                          </>
                        : <span className="text-blue-200/60">{line}</span>
                      }
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="card-glass p-8 animate-fade-in-up">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <metric.icon className="w-7 h-7 text-cyan-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gradient mb-1">{metric.value}</div>
                <div className="text-blue-200/50 text-sm">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SANUSSection;
