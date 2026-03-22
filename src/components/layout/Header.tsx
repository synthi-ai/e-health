'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  Database,
  Server,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
  FlaskConical,
  Activity,
  Smartphone,
  Building2,
  Users,
  FileText,
  Settings,
  BookOpen,
  LucideIcon,
} from 'lucide-react';
import { useTranslation } from '@/i18n/context';

interface SubItem {
  name: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

interface NavItem {
  name: string;
  type: 'dropdown' | 'link';
  href?: string;
  items?: SubItem[];
}

const Header = () => {
  const { t, locale, setLocale } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeAll = () => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  };

  const navigation: NavItem[] = [
    {
      name: t('nav.platform'),
      type: 'dropdown',
      items: [
        { name: t('nav.platform'), href: '/platform', icon: Globe, description: t('nav.platformDesc') },
        { name: t('nav.nhdb'), href: '/platform#nhdb', icon: Globe, description: t('nav.nhdbDesc') },
        { name: t('nav.sanus'), href: '/platform#sanus', icon: Server, description: t('nav.sanusDesc') },
        { name: t('nav.vericare'), href: '/blockchain', icon: ShieldCheck, description: t('nav.vericareDesc') },
        { name: t('nav.vitalis'), href: '/platform#vitalis', icon: HeartPulse, description: t('nav.vitalisDesc') },
        { name: t('nav.data'), href: '/data', icon: Database, description: t('nav.dataDesc') },
      ],
    },
    {
      name: t('nav.solutions'),
      type: 'dropdown',
      items: [
        { name: t('nav.allSolutions'), href: '/solutions', icon: Settings, description: t('nav.allSolutionsDesc') },
        { name: t('nav.care'), href: '/solutions/care', icon: Stethoscope, description: t('nav.careDesc') },
        { name: t('nav.diagnostic'), href: '/solutions/diagnostic', icon: FlaskConical, description: t('nav.diagnosticDesc') },
        { name: t('nav.publicHealth'), href: '/solutions/public-health', icon: Activity, description: t('nav.publicHealthDesc') },
        { name: t('nav.citizen'), href: '/solutions/citizen', icon: Smartphone, description: t('nav.citizenDesc') },
      ],
    },
    {
      name: t('nav.whoWeServe'),
      type: 'link',
      href: '/who-we-serve',
    },
    {
      name: t('nav.company'),
      type: 'dropdown',
      items: [
        { name: t('nav.about'), href: '/about', icon: Building2, description: t('nav.aboutDesc') },
        { name: t('nav.ehrNational'), href: '/ehr-national', icon: FileText, description: t('nav.ehrNationalDesc') },
        { name: t('nav.blockchain'), href: '/blockchain', icon: ShieldCheck, description: t('nav.blockchainDesc') },
        { name: t('nav.team'), href: '/about#team', icon: Users, description: t('nav.teamDesc') },
      ],
    },
    {
      name: t('nav.resources'),
      type: 'dropdown',
      items: [
        { name: t('nav.documentation'), href: '/resources', icon: BookOpen, description: t('nav.documentationDesc') },
        { name: t('nav.whitepaper'), href: '/resources#whitepaper', icon: FileText, description: t('nav.whitepaperDesc') },
        { name: t('nav.apiReference'), href: '/resources#api', icon: Settings, description: t('nav.apiReferenceDesc') },
        { name: t('nav.support'), href: '/resources#support', icon: Users, description: t('nav.supportDesc') },
      ],
    },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-[#0f172a] hover:opacity-80 transition-opacity" onClick={closeAll}>
            <span className="text-[#042aff]">Synthi</span>-Ehealth
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.type === 'dropdown' ? (
                  <div className="relative">
                    <button
                      className={`flex items-center gap-1 transition-colors text-[14px] font-medium px-3 py-2 rounded-lg ${
                        activeDropdown === item.name
                          ? 'text-[#042aff]'
                          : 'text-[#0f172a] hover:text-[#042aff]'
                      }`}
                      onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                      onMouseEnter={() => setActiveDropdown(item.name)}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                    </button>

                    {activeDropdown === item.name && item.items && (
                      <div
                        className="absolute top-full left-0 mt-2 w-72 bg-white border border-[#e5e7eb] rounded-xl shadow-lg overflow-hidden"
                        onMouseLeave={() => setActiveDropdown(null)}
                      >
                        <div className="p-2">
                          {item.items.map((sub, i) => (
                            <Link
                              key={i}
                              href={sub.href}
                              className="group flex items-start gap-3 p-3 rounded-lg hover:bg-[#f6f8fa] transition-colors"
                              onClick={closeAll}
                            >
                              <div className="w-9 h-9 rounded-lg bg-[#eef2ff] flex items-center justify-center flex-shrink-0 group-hover:bg-[#dbeafe] transition-colors">
                                <sub.icon className="w-4 h-4 text-[#042aff]" />
                              </div>
                              <div>
                                <h4 className="text-[14px] font-medium text-[#0f172a] group-hover:text-[#042aff] transition-colors">
                                  {sub.name}
                                </h4>
                                <p className="text-[12px] text-[#6b7280] mt-0.5 leading-relaxed">{sub.description}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href || '#'}
                    className="text-[#0f172a] hover:text-[#042aff] transition-colors text-[14px] font-medium px-3 py-2 rounded-lg"
                    onClick={closeAll}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}

            {/* Language Switcher */}
            <button
              onClick={() => setLocale(locale === 'en' ? 'fr' : 'en')}
              className="text-[13px] font-medium text-[#6b7280] hover:text-[#042aff] px-2 py-1 rounded transition-colors ml-1"
            >
              {locale === 'en' ? 'FR' : 'EN'}
            </button>

            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-[#e5e7eb]">
              <Link
                href="/contact"
                className="text-[14px] font-semibold text-[#0f172a] hover:text-[#042aff] transition-colors px-4 py-2"
              >
                {t('nav.contactSales')}
              </Link>
              <Link
                href="/contact"
                className="text-[14px] font-semibold text-white bg-[#042aff] hover:bg-[#0022cc] px-5 py-2.5 rounded-full transition-all hover:shadow-[0_4px_12px_rgba(4,42,255,0.3)]"
              >
                {t('nav.getStarted')}
              </Link>
            </div>
          </nav>

          {/* Mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setLocale(locale === 'en' ? 'fr' : 'en')}
              className="text-[13px] font-medium text-[#6b7280] hover:text-[#042aff] px-2 py-1 rounded transition-colors"
            >
              {locale === 'en' ? 'FR' : 'EN'}
            </button>
            <button
              className="text-[#0f172a] p-2 hover:bg-[#f6f8fa] rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-[#e5e7eb] max-h-[80vh] overflow-y-auto">
            <nav className="flex flex-col gap-0.5 pt-4">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.type === 'dropdown' ? (
                    <div>
                      <button
                        className="flex items-center justify-between w-full text-[#0f172a] hover:text-[#042aff] transition-colors p-3 rounded-lg"
                        onClick={() => setActiveDropdown(activeDropdown === `m-${item.name}` ? null : `m-${item.name}`)}
                      >
                        <span className="text-[14px] font-medium">{item.name}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === `m-${item.name}` ? 'rotate-180' : ''}`} />
                      </button>
                      {activeDropdown === `m-${item.name}` && item.items && (
                        <div className="ml-4 mt-1 space-y-0.5">
                          {item.items.map((sub, i) => (
                            <Link
                              key={i}
                              href={sub.href}
                              className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-[#f6f8fa] transition-colors"
                              onClick={closeAll}
                            >
                              <sub.icon className="w-4 h-4 text-[#042aff]" />
                              <div>
                                <span className="text-[14px] text-[#0f172a] block">{sub.name}</span>
                                <span className="text-[12px] text-[#6b7280]">{sub.description}</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href || '#'}
                      className="block text-[#0f172a] hover:text-[#042aff] transition-colors p-3 rounded-lg text-[14px] font-medium"
                      onClick={closeAll}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-[#e5e7eb]">
                <Link href="/contact" className="text-center text-[14px] font-semibold text-[#0f172a] border border-[#e5e7eb] px-5 py-2.5 rounded-full hover:border-[#042aff] hover:text-[#042aff] transition-colors">
                  {t('nav.contactSales')}
                </Link>
                <Link href="/contact" className="text-center text-[14px] font-semibold text-white bg-[#042aff] px-5 py-2.5 rounded-full hover:bg-[#0022cc] transition-colors">
                  {t('nav.getStarted')}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>

      {activeDropdown && !activeDropdown.startsWith('m-') && (
        <div className="fixed inset-0 bg-transparent z-[-1]" onClick={closeAll} />
      )}
    </header>
  );
};

export default Header;
