'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Mail,
  MapPin,
  Phone,
  Globe,
  Shield,
  ArrowUp,
  Send,
} from 'lucide-react';

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [newsletter, setNewsletter] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = () => {
    console.log('Newsletter subscription:', newsletter);
    setNewsletter('');
  };

  const footerColumns = [
    {
      title: 'Plateforme',
      links: [
        { name: 'NHDB', href: '/platform#nhdb' },
        { name: 'SANUS', href: '/platform#sanus' },
        { name: 'VeriCare', href: '/blockchain' },
        { name: 'VITALIS', href: '/platform#vitalis' },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { name: 'Soins', href: '/solutions/soins' },
        { name: 'Diagnostic', href: '/solutions/diagnostic' },
        { name: 'Sant\u00e9 Publique', href: '/solutions/sante-publique' },
        { name: 'Citoyen', href: '/solutions/citoyen' },
      ],
    },
    {
      title: 'Ressources',
      links: [
        { name: 'Documentation', href: '/resources' },
        { name: 'Livre Blanc', href: '/resources#whitepaper' },
        { name: 'API Reference', href: '/resources#api' },
        { name: 'Support', href: '/resources#support' },
      ],
    },
    {
      title: 'Entreprise',
      links: [
        { name: '\u00c0 propos', href: '/about' },
        { name: 'Contact', href: '/contact' },
        { name: 'EHR National', href: '/ehr-national' },
        { name: 'Blockchain', href: '/blockchain' },
      ],
    },
  ];

  const contactInfo = [
    { icon: MapPin, label: 'Si\u00e8ge', value: 'Douala, Cameroun' },
    { icon: Phone, label: 'T\u00e9l\u00e9phone', value: '+237 651869182' },
    { icon: Mail, label: 'Email', value: 'info@synthi-ehealth.com' },
    { icon: Globe, label: 'Couverture', value: 'Afrique & International' },
  ];

  const complianceBadges = ['FHIR R4/R5', 'Hyperledger Fabric', 'SSI/DID', 'AES-256', 'Zero-Trust'];

  return (
    <footer className="section-dark pt-20 pb-8 border-t border-white/[0.06]">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-6 gap-12 mb-16">
          {/* Company Info & Newsletter */}
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold text-gradient mb-4 inline-block">
              Synthi-Ehealth
            </Link>
            <p className="text-blue-200/50 leading-relaxed mb-6 text-sm">
              L&apos;Infrastructure de V&eacute;rit&eacute; M&eacute;dicale. Souverainet&eacute; patient,
              confiance cryptographique et interop&eacute;rabilit&eacute; native pour la
              transformation digitale de la sant&eacute; nationale.
            </p>

            {/* Newsletter */}
            <form onSubmit={(e) => { e.preventDefault(); handleNewsletterSubmit(); }} className="mb-6">
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400" />
                Restez inform&eacute;
              </h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={newsletter}
                  onChange={(e) => setNewsletter(e.target.value)}
                  placeholder="votre@email.com"
                  className="flex-1 px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white placeholder-blue-200/30 text-sm focus:outline-none focus:border-cyan-500/40"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-cyan-500/20 border border-cyan-500/30 rounded-lg text-cyan-400 hover:bg-cyan-500/30 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Social Links with SVG icons */}
            <div className="flex gap-3">
              {[
                { label: 'Twitter', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                { label: 'LinkedIn', path: 'M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z' },
                { label: 'GitHub', path: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center hover:bg-cyan-500/10 hover:border-cyan-500/20 transition-colors group"
                  aria-label={social.label}
                >
                  <svg className="w-4 h-4 text-blue-200/40 group-hover:text-cyan-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Footer Columns */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                {column.title}
              </h4>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-blue-200/40 hover:text-cyan-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Information */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 py-8 border-t border-white/[0.06]">
          {contactInfo.map((contact, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <contact.icon className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <div className="text-xs text-blue-200/40">{contact.label}</div>
                <div className="text-sm text-white/80">{contact.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Compliance Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 py-6 border-t border-white/[0.06]">
          {complianceBadges.map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-xs text-blue-200/50"
            >
              <Shield className="w-3 h-3 text-cyan-400/60" />
              {badge}
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-white/[0.06] text-center">
          <p className="text-blue-200/30 text-sm">
            &copy; 2025 <span className="text-white/60">Dergote</span>. All
            rights reserved.{' '}
            <span className="text-gradient">
              L&apos;Infrastructure de V&eacute;rit&eacute; M&eacute;dicale.
            </span>
          </p>
          <div className="flex justify-center items-center gap-6 mt-3">
            <div className="flex items-center gap-1.5 text-green-400/60">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs">Operational</span>
            </div>
            <div className="flex items-center gap-1.5 text-blue-200/30">
              <Shield className="w-3 h-3" />
              <span className="text-xs">Zero-Trust Secured</span>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-full flex items-center justify-center hover:bg-cyan-500/30 transition-colors z-50 backdrop-blur-sm"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
