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
  Phone,
  BookOpen,
  LucideIcon,
} from 'lucide-react';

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
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeAllDropdowns = () => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  };

  const navigation: NavItem[] = [
    {
      name: 'Plateforme',
      type: 'dropdown',
      items: [
        { name: 'Vue d\u2019ensemble', href: '/platform', icon: Globe, description: 'Le Mod\u00e8le des 4 Couches' },
        { name: 'NHDB', href: '/platform#nhdb', icon: Globe, description: 'Programme National \u2014 Vision & Cadre' },
        { name: 'SANUS', href: '/platform#sanus', icon: Server, description: 'Architecture Op\u00e9rationnelle' },
        { name: 'VeriCare', href: '/blockchain', icon: ShieldCheck, description: 'Couche de Confiance' },
        { name: 'VITALIS', href: '/platform#vitalis', icon: HeartPulse, description: '\u00c9cosyst\u00e8me de Services' },
      ],
    },
    {
      name: 'Solutions',
      type: 'dropdown',
      items: [
        { name: 'Toutes les Solutions', href: '/solutions', icon: Settings, description: 'Solutions par domaine m\u00e9tier' },
        { name: 'Soins', href: '/solutions/soins', icon: Stethoscope, description: 'Consultations, plans de soins, urgences' },
        { name: 'Diagnostic', href: '/solutions/diagnostic', icon: FlaskConical, description: 'Laboratoire, pharmacie, imagerie' },
        { name: 'Sant\u00e9 Publique', href: '/solutions/sante-publique', icon: Activity, description: 'Surveillance, vaccination, recherche' },
        { name: 'Citoyen', href: '/solutions/citoyen', icon: Smartphone, description: 'Portail patient, t\u00e9l\u00e9m\u00e9decine' },
      ],
    },
    {
      name: 'Qui nous servons',
      type: 'link',
      href: '/who-we-serve',
    },
    {
      name: 'Entreprise',
      type: 'dropdown',
      items: [
        { name: '\u00c0 propos', href: '/about', icon: Building2, description: 'Notre mission et notre vision' },
        { name: 'EHR National', href: '/ehr-national', icon: FileText, description: 'Dossier de Sant\u00e9 \u00c9lectronique' },
        { name: 'Blockchain', href: '/blockchain', icon: ShieldCheck, description: 'Infrastructure de confiance' },
        { name: '\u00c9quipe', href: '/about#team', icon: Users, description: 'Les experts derri\u00e8re NHDB' },
      ],
    },
    {
      name: 'Ressources',
      type: 'dropdown',
      items: [
        { name: 'Documentation', href: '/resources', icon: BookOpen, description: 'Guides techniques et API' },
        { name: 'Livre Blanc', href: '/resources#whitepaper', icon: FileText, description: 'Architecture d\u00e9taill\u00e9e NHDB' },
        { name: 'API Reference', href: '/resources#api', icon: Settings, description: 'Documentation d\u00e9veloppeur' },
        { name: 'Support', href: '/resources#support', icon: Users, description: 'Assistance technique 24/7' },
      ],
    },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#060b18]/90 backdrop-blur-md border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-bold text-gradient hover:opacity-80 transition-opacity"
            onClick={closeAllDropdowns}
          >
            Synthi-Ehealth
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.type === 'dropdown' ? (
                  <div className="relative">
                    <button
                      className="flex items-center gap-1 text-blue-200/70 hover:text-white transition-colors text-sm px-3 py-2 rounded-lg hover:bg-white/[0.04]"
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.name ? null : item.name
                        )
                      }
                      onMouseEnter={() => setActiveDropdown(item.name)}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          activeDropdown === item.name ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {activeDropdown === item.name && item.items && (
                      <div
                        className="absolute top-full left-0 mt-2 w-80 bg-[#0a1628]/95 backdrop-blur-md border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden"
                        onMouseLeave={() => setActiveDropdown(null)}
                      >
                        <div className="p-2">
                          {item.items.map((subItem, index) => (
                            <Link
                              key={index}
                              href={subItem.href}
                              className="group flex items-start gap-3 p-3 rounded-lg hover:bg-white/[0.04] transition-colors"
                              onClick={closeAllDropdowns}
                            >
                              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                                <subItem.icon className="w-4 h-4 text-cyan-400" />
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
                                  {subItem.name}
                                </h4>
                                <p className="text-xs text-blue-200/40 mt-0.5">
                                  {subItem.description}
                                </p>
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
                    className="text-blue-200/70 hover:text-white transition-colors text-sm px-3 py-2 rounded-lg hover:bg-white/[0.04]"
                    onClick={closeAllDropdowns}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}

            <div className="flex items-center gap-3 ml-4">
              <Link href="/resources" className="pill-btn pill-btn-secondary text-sm !px-4 !py-2">
                Documentation
              </Link>
              <Link href="/contact" className="pill-btn pill-btn-primary text-sm !px-5 !py-2.5">
                <Phone className="w-3.5 h-3.5" />
                <span>Demander une D\u00e9mo</span>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2 hover:bg-white/[0.06] rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-white/[0.06] max-h-[80vh] overflow-y-auto">
            <nav className="flex flex-col gap-1 pt-4">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.type === 'dropdown' ? (
                    <div>
                      <button
                        className="flex items-center justify-between w-full text-blue-200/70 hover:text-white transition-colors p-3 rounded-lg hover:bg-white/[0.04]"
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === `mobile-${item.name}`
                              ? null
                              : `mobile-${item.name}`
                          )
                        }
                      >
                        <span className="text-sm font-medium">{item.name}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            activeDropdown === `mobile-${item.name}`
                              ? 'rotate-180'
                              : ''
                          }`}
                        />
                      </button>

                      {activeDropdown === `mobile-${item.name}` &&
                        item.items && (
                          <div className="ml-4 mt-1 space-y-1">
                            {item.items.map((subItem, index) => (
                              <Link
                                key={index}
                                href={subItem.href}
                                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-white/[0.04] transition-colors"
                                onClick={closeAllDropdowns}
                              >
                                <subItem.icon className="w-4 h-4 text-cyan-400" />
                                <div>
                                  <span className="text-sm text-blue-200/70 block">
                                    {subItem.name}
                                  </span>
                                  <span className="text-xs text-blue-200/30">
                                    {subItem.description}
                                  </span>
                                </div>
                              </Link>
                            ))}
                          </div>
                        )}
                    </div>
                  ) : (
                    <Link
                      href={item.href || '#'}
                      className="block text-blue-200/70 hover:text-white transition-colors p-3 rounded-lg hover:bg-white/[0.04] text-sm"
                      onClick={closeAllDropdowns}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-white/[0.06]">
                <Link href="/resources" className="pill-btn pill-btn-secondary text-sm text-center justify-center">
                  Documentation
                </Link>
                <Link href="/contact" className="pill-btn pill-btn-primary text-sm text-center justify-center">
                  Demander une D\u00e9mo
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>

      {/* Click-away overlay */}
      {activeDropdown && !activeDropdown.startsWith('mobile-') && (
        <div
          className="fixed inset-0 bg-transparent z-[-1]"
          onClick={closeAllDropdowns}
        />
      )}
    </header>
  );
};

export default Header;
