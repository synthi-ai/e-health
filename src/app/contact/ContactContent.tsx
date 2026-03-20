"use client";

import { useState } from 'react';
import {
  MapPin, Phone, Mail, Globe,
  ChevronDown, Send,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const contactCards = [
  { icon: MapPin, label: 'Adresse', value: 'Douala, Cameroun', detail: 'Si\u00e8ge social' },
  { icon: Phone, label: 'T\u00e9l\u00e9phone', value: '+237 651869182', detail: 'Lun-Ven, 8h-18h' },
  { icon: Mail, label: 'Email', value: 'info@synthi-ehealth.com', detail: 'R\u00e9ponse sous 24h' },
  { icon: Globe, label: 'Couverture', value: 'Afrique & International', detail: 'D\u00e9ploiement mondial' },
];

const faqItems = [
  {
    question: 'Comment d\u00e9marrer un projet pilote ?',
    answer: 'Contactez-nous via le formulaire pour planifier une d\u00e9monstration. Nous d\u00e9finirons ensemble le p\u00e9rim\u00e8tre du pilote, les \u00e9tablissements concern\u00e9s et le calendrier de d\u00e9ploiement.',
  },
  {
    question: 'Quel est le co\u00fbt de la solution ?',
    answer: 'Le mod\u00e8le tarifaire d\u00e9pend de la taille de l\u2019organisation et du nombre d\u2019\u00e9tablissements. Nous proposons des licences flexibles avec un mod\u00e8le SaaS ou on-premise selon vos besoins.',
  },
  {
    question: 'Combien de temps pour une int\u00e9gration ?',
    answer: 'Gr\u00e2ce \u00e0 l\u2019approche API-first et aux connecteurs FHIR/HL7 pr\u00e9construits, une int\u00e9gration typique prend quelques jours \u00e0 quelques semaines selon la complexit\u00e9 de vos syst\u00e8mes existants.',
  },
  {
    question: 'Proposez-vous une formation ?',
    answer: 'Oui, nous offrons des formations compl\u00e8tes pour les \u00e9quipes techniques et m\u00e9dicales, incluant la prise en main de la plateforme, l\u2019administration et l\u2019int\u00e9gration.',
  },
];

const ContactContent = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', organization: '', role: '', message: '' });
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 section-dark">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="Contact"
            title="Parlons de"
            titleAccent="Votre Projet"
            subtitle="Notre \u00e9quipe est disponible pour discuter de vos besoins et vous accompagner dans votre transformation digitale."
          />
        </div>
      </section>

      {/* Form + Contact Info */}
      <section className="section-muted py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Form */}
            <div className="animate-fade-in-up">
              <div className="card-glass p-8">
                <h3 className="text-xl font-semibold text-white mb-6">Envoyez-nous un message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-blue-200/50 mb-1.5">Nom complet</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-blue-200/30 text-sm focus:outline-none focus:border-cyan-500/40"
                        placeholder="Jean Dupont"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-blue-200/50 mb-1.5">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-blue-200/30 text-sm focus:outline-none focus:border-cyan-500/40"
                        placeholder="jean@exemple.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-blue-200/50 mb-1.5">Organisation</label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-blue-200/30 text-sm focus:outline-none focus:border-cyan-500/40"
                        placeholder="H\u00f4pital Central"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-blue-200/50 mb-1.5">R\u00f4le</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white text-sm focus:outline-none focus:border-cyan-500/40 appearance-none"
                      >
                        <option value="" className="bg-[#0a1628]">S\u00e9lectionnez un r\u00f4le</option>
                        <option value="decision-maker" className="bg-[#0a1628]">D\u00e9cideur / Direction</option>
                        <option value="technical" className="bg-[#0a1628]">Technique / IT</option>
                        <option value="medical" className="bg-[#0a1628]">M\u00e9dical / Clinique</option>
                        <option value="government" className="bg-[#0a1628]">Gouvernement / R\u00e9gulateur</option>
                        <option value="research" className="bg-[#0a1628]">Recherche</option>
                        <option value="other" className="bg-[#0a1628]">Autre</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-blue-200/50 mb-1.5">Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-blue-200/30 text-sm focus:outline-none focus:border-cyan-500/40 resize-none"
                      placeholder="D\u00e9crivez votre projet ou vos besoins..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="pill-btn pill-btn-primary w-full justify-center"
                  >
                    <Send className="w-4 h-4" />
                    Envoyer le message
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-4 animate-fade-in-up delay-200">
              <h3 className="text-xl font-semibold text-white mb-6">Coordonn\u00e9es</h3>
              {contactCards.map((card, index) => (
                <div
                  key={index}
                  className="card-glass-hover p-6 flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                    <card.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs text-blue-200/40">{card.label}</div>
                    <div className="text-white font-medium">{card.value}</div>
                    <div className="text-xs text-blue-200/30 mt-0.5">{card.detail}</div>
                  </div>
                </div>
              ))}

              {/* Map Placeholder */}
              <div className="card-glass p-8 text-center mt-6">
                <div className="w-full h-48 rounded-lg bg-white/[0.02] border border-white/[0.06] flex items-center justify-center mb-4">
                  <MapPin className="w-12 h-12 text-cyan-400/20" />
                </div>
                <p className="text-blue-200/40 text-sm">Douala, Cameroun</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-dark py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <SectionHeader
            eyebrow="FAQ"
            title="Questions"
            titleAccent="Fr\u00e9quentes"
          />
          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="card-glass overflow-hidden animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s` }}>
                <button
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="text-white font-medium pr-4">{item.question}</span>
                  <ChevronDown className={`w-5 h-5 text-blue-200/40 flex-shrink-0 transition-transform duration-200 ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-blue-200/60 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactContent;
