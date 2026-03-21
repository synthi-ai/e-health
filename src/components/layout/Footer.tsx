'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Send, ArrowUp } from 'lucide-react';
import { useTranslation } from '@/i18n/context';

const Footer = () => {
  const { t } = useTranslation();
  const [newsletter, setNewsletter] = useState('');

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const columns = [
    {
      title: t('footer.platform'),
      links: [
        { name: 'NHDB', href: '/platform#nhdb' },
        { name: 'SANUS', href: '/platform#sanus' },
        { name: 'VeriCare', href: '/blockchain' },
        { name: 'VITALIS', href: '/platform#vitalis' },
        { name: t('nav.data'), href: '/data' },
      ],
    },
    {
      title: t('footer.solutions'),
      links: [
        { name: t('footer.care'), href: '/solutions/care' },
        { name: t('footer.diagnostic'), href: '/solutions/diagnostic' },
        { name: t('footer.publicHealth'), href: '/solutions/public-health' },
        { name: t('footer.citizen'), href: '/solutions/citizen' },
      ],
    },
    {
      title: t('footer.resources'),
      links: [
        { name: t('nav.documentation'), href: '/resources' },
        { name: t('nav.whitepaper'), href: '/resources#whitepaper' },
        { name: t('nav.apiReference'), href: '/resources#api' },
        { name: t('nav.support'), href: '/resources#support' },
      ],
    },
    {
      title: t('footer.company'),
      links: [
        { name: t('footer.aboutLink'), href: '/about' },
        { name: t('footer.contact'), href: '/contact' },
        { name: t('footer.careers'), href: '#' },
        { name: t('footer.press'), href: '#' },
      ],
    },
  ];

  return (
    <footer>
      {/* Main footer — white background */}
      <div className="bg-white border-t border-[#e5e7eb]">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
          <div className="grid lg:grid-cols-6 gap-12">
            {/* Brand + newsletter */}
            <div className="lg:col-span-2">
              <Link href="/" className="text-xl font-bold text-[#0f172a] inline-block mb-3">
                <span className="text-[#042aff]">Synthi</span>-Ehealth
              </Link>
              <p className="text-[#6b7280] text-[14px] leading-relaxed mb-6">
                {t('footer.description')}
              </p>

              {/* Newsletter */}
              <div className="mb-6">
                <h4 className="text-[13px] font-semibold text-[#0f172a] mb-3 uppercase tracking-wider">
                  {t('footer.stayInformed')}
                </h4>
                <form onSubmit={(e) => { e.preventDefault(); setNewsletter(''); }} className="flex gap-2">
                  <input
                    type="email"
                    value={newsletter}
                    onChange={(e) => setNewsletter(e.target.value)}
                    placeholder={t('newsletter.placeholder')}
                    className="flex-1 px-4 py-2.5 bg-white border border-[#e5e7eb] rounded-lg text-[#0f172a] placeholder-[#9ca3af] text-[14px] focus:outline-none focus:border-[#042aff] focus:ring-1 focus:ring-[#042aff] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#042aff] text-white rounded-lg hover:bg-[#0022cc] transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Socials */}
              <div className="flex gap-3">
                {[
                  { label: 'Twitter', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                  { label: 'LinkedIn', path: 'M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z' },
                  { label: 'GitHub', path: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    className="w-9 h-9 rounded-lg bg-white border border-[#e5e7eb] flex items-center justify-center hover:border-[#042aff] hover:bg-[#eef2ff] transition-colors group"
                    aria-label={s.label}
                  >
                    <svg className="w-4 h-4 text-[#6b7280] group-hover:text-[#042aff] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Columns */}
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-[13px] font-semibold text-[#0f172a] mb-4 uppercase tracking-wider">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-[14px] text-[#6b7280] hover:text-[#042aff] transition-colors">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar — dark background (Ultralytics style) */}
      <div className="bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#94a3b8] text-[13px]">
            &copy; {t('footer.copyright')}
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-[#94a3b8] hover:text-white text-[13px] transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-[#94a3b8] hover:text-white text-[13px] transition-colors">
              Privacy Policy
            </Link>
            <div className="flex items-center gap-1.5 text-[#4ade80]">
              <div className="w-1.5 h-1.5 bg-[#4ade80] rounded-full animate-pulse" />
              <span className="text-[12px]">{t('footer.operational')}</span>
            </div>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg border border-[#334155] flex items-center justify-center hover:border-[#042aff] hover:bg-[#1e293b] transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4 text-[#94a3b8]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
