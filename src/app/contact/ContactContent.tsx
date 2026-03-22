"use client";

import { useState } from 'react';
import { MapPin, Phone, Mail, Globe, ChevronDown, Send } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const ContactContent = () => {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', organization: '', role: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', organization: '', role: '', message: '' });
  };

  const contactCards = [
    { icon: MapPin, label: t('contact.info.address'), value: t('contact.info.addressValue'), detail: t('contact.info.addressDetail') },
    { icon: Phone, label: t('contact.info.phone'), value: t('contact.info.phoneValue'), detail: t('contact.info.phoneDetail') },
    { icon: Mail, label: t('contact.info.email'), value: t('contact.info.emailValue'), detail: t('contact.info.emailDetail') },
    { icon: Globe, label: t('contact.info.coverage'), value: t('contact.info.coverageValue'), detail: t('contact.info.coverageDetail') },
  ];

  const faqItems = (t('contact.faq.items') as unknown as Array<{ question: string; answer: string }>) || [];

  const roles = t('contact.form.roles') as unknown as Record<string, string>;

  return (
    <>
      <section className="relative min-h-[800px] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="https://www.datavant.com/wp-content/uploads/2025/12/Datavant-circles-animation-white-transcode.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-16 w-full">
          <SectionHeader
            eyebrow={t('contact.eyebrow')}
            title={t('contact.title')}
            subtitle={t('contact.subtitle')}
          />
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="animate-fade-in-up">
              <div className="bg-white rounded-xl border border-gray-200 p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">{t('contact.form.title')}</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1.5">{t('contact.form.name')}</label>
                      <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-[#042aff] focus:ring-1 focus:ring-[#042aff]" placeholder={t('contact.form.namePlaceholder')} required />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1.5">{t('contact.form.email')}</label>
                      <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-[#042aff] focus:ring-1 focus:ring-[#042aff]" placeholder={t('contact.form.emailPlaceholder')} required />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1.5">{t('contact.form.organization')}</label>
                      <input type="text" value={formData.organization} onChange={(e) => setFormData({ ...formData, organization: e.target.value })} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-[#042aff] focus:ring-1 focus:ring-[#042aff]" placeholder={t('contact.form.organizationPlaceholder')} />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1.5">{t('contact.form.role')}</label>
                      <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-[#042aff] focus:ring-1 focus:ring-[#042aff] appearance-none">
                        <option value="">{t('contact.form.rolePlaceholder')}</option>
                        <option value="decision-maker">{roles?.decisionMaker}</option>
                        <option value="technical">{roles?.technical}</option>
                        <option value="medical">{roles?.medical}</option>
                        <option value="government">{roles?.government}</option>
                        <option value="research">{roles?.research}</option>
                        <option value="other">{roles?.other}</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1.5">{t('contact.form.message')}</label>
                    <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={5} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-[#042aff] focus:ring-1 focus:ring-[#042aff] resize-none" placeholder={t('contact.form.messagePlaceholder')} required />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center">
                    <Send className="w-4 h-4" />
                    {t('contact.form.submit')}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 animate-fade-in-up delay-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">{t('contact.info.title')}</h3>
              {contactCards.map((card, i) => (
                <div key={i} className="card-glass-hover p-6 flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                    <card.icon className="w-6 h-6 text-[#042aff]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">{card.label}</div>
                    <div className="text-gray-900 font-medium">{card.value}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{card.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader title={t('contact.faq.title')} />
          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems?.map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <button className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span className="text-gray-900 font-medium pr-4">{item.question}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-gray-500 leading-relaxed">{item.answer}</p>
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
