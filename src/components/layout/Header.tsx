'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  ChevronDown,
  Globe,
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
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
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
      className={`fixed top-0 w-full z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-gray-900 hover:opacity-80 transition-opacity" onClick={closeAll}>
            <span className="text-[#042aff]">Synthi</span>-Ehealth
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.type === 'dropdown' ? (
                  <div className="relative">
                    <button
                      className="flex items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors text-sm px-3 py-2 rounded-lg hover:bg-gray-50"
                      onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                      onMouseEnter={() => setActiveDropdown(item.name)}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                    </button>

                    {activeDropdown === item.name && item.items && (
                      <div
                        className="absolute top-full left-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden"
                        onMouseLeave={() => setActiveDropdown(null)}
                      >
                        <div className="p-2">
                          {item.items.map((sub, i) => (
                            <Link
                              key={i}
                              href={sub.href}
                              className="group flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                              onClick={closeAll}
                            >
                              <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                                <sub.icon className="w-4 h-4 text-[#042aff]" />
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-gray-900 group-hover:text-[#042aff] transition-colors">
                                  {sub.name}
                                </h4>
                                <p className="text-xs text-gray-500 mt-0.5">{sub.description}</p>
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
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm px-3 py-2 rounded-lg hover:bg-gray-50"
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
              className="text-sm text-gray-500 hover:text-gray-900 px-2 py-1 rounded hover:bg-gray-50 transition-colors ml-2"
            >
              {locale === 'en' ? 'FR' : 'EN'}
            </button>

            <div className="flex items-center gap-2 ml-3">
              <Link href="/contact" className="btn-secondary text-sm !px-4 !py-2">
                {t('nav.contactSales')}
              </Link>
              <Link href="/contact" className="btn-primary text-sm !px-5 !py-2.5">
                {t('nav.getStarted')}
              </Link>
            </div>
          </nav>

          {/* Mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setLocale(locale === 'en' ? 'fr' : 'en')}
              className="text-sm text-gray-500 hover:text-gray-900 px-2 py-1 rounded hover:bg-gray-50"
            >
              {locale === 'en' ? 'FR' : 'EN'}
            </button>
            <button
              className="text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-100 max-h-[80vh] overflow-y-auto">
            <nav className="flex flex-col gap-1 pt-4">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.type === 'dropdown' ? (
                    <div>
                      <button
                        className="flex items-center justify-between w-full text-gray-700 hover:text-gray-900 transition-colors p-3 rounded-lg hover:bg-gray-50"
                        onClick={() => setActiveDropdown(activeDropdown === `m-${item.name}` ? null : `m-${item.name}`)}
                      >
                        <span className="text-sm font-medium">{item.name}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === `m-${item.name}` ? 'rotate-180' : ''}`} />
                      </button>
                      {activeDropdown === `m-${item.name}` && item.items && (
                        <div className="ml-4 mt-1 space-y-1">
                          {item.items.map((sub, i) => (
                            <Link
                              key={i}
                              href={sub.href}
                              className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors"
                              onClick={closeAll}
                            >
                              <sub.icon className="w-4 h-4 text-[#042aff]" />
                              <div>
                                <span className="text-sm text-gray-700 block">{sub.name}</span>
                                <span className="text-xs text-gray-400">{sub.description}</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href || '#'}
                      className="block text-gray-700 hover:text-gray-900 transition-colors p-3 rounded-lg hover:bg-gray-50 text-sm"
                      onClick={closeAll}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-gray-100">
                <Link href="/contact" className="btn-secondary text-sm text-center justify-center">
                  {t('nav.contactSales')}
                </Link>
                <Link href="/contact" className="btn-primary text-sm text-center justify-center">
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
