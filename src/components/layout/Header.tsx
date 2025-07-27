'use client'

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Database, 
  Brain, 
  Shield, 
  Stethoscope, 
  Rocket, 
  Heart, 
  Globe, 
  FileText,
  Users,
  Settings,
  Phone,
  LucideIcon // Import LucideIcon for type checking
} from 'lucide-react';

// Define a type for navigation items to ensure type safety
interface NavItem {
  name: string;
  type: 'dropdown' | 'link';
  href?: string;
  items?: {
    name: string;
    href: string;
    icon: LucideIcon; // Use LucideIcon type for the icon
    description: string;
  }[];
}

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null); // Explicitly type activeDropdown

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDropdownToggle = (dropdown: string) => { // Explicitly type dropdown
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const closeAllDropdowns = () => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  };

  const navigation: NavItem[] = [ // Apply the NavItem type to navigation
    {
      name: 'Solutions',
      type: 'dropdown',
      items: [
        {
          name: 'EHR National System',
          href: '/ehr-national',
          icon: Database,
          description: 'Unified national medical records system'
        },
        {
          name: 'AI Diagnostic Engine',
          href: '/ai-diagnostics',
          icon: Brain,
          description: 'Advanced AI-powered diagnostic solutions'
        },
        {
          name: 'Blockchain Security',
          href: '/blockchain',
          icon: Shield,
          description: 'Secure healthcare data with blockchain'
        },
        {
          name: 'Telemedicine Platform',
          href: '/telemedicine',
          icon: Stethoscope,
          description: 'Remote healthcare delivery system'
        },
        {
          name: 'Space Medicine',
          href: '/space-medicine',
          icon: Rocket,
          description: 'Healthcare solutions for space missions'
        },
        {
          name: 'Preventive Care AI',
          href: '/preventive-care',
          icon: Heart,
          description: 'Proactive health monitoring and prevention'
        }
      ]
    },
    {
      name: 'Company',
      type: 'dropdown',
      items: [
        {
          name: 'About Us',
          href: '/about',
          icon: Users,
          description: 'Learn about our mission and team'
        },
        {
          name: 'Our Mission',
          href: '#mission',
          icon: Heart,
          description: 'Building next-generation healthcare'
        },
        {
          name: 'Technology',
          href: '#technology',
          icon: Settings,
          description: 'Advanced healthcare technology stack'
        },
        {
          name: 'Global Health',
          href: '/global-health',
          icon: Globe,
          description: 'Addressing worldwide health disparities'
        }
      ]
    },
    {
      name: 'Resources',
      type: 'dropdown',
      items: [
        {
          name: 'Documentation',
          href: '/docs',
          icon: FileText,
          description: 'Technical documentation and guides'
        },
        {
          name: 'Research Papers',
          href: '/research',
          icon: Brain,
          description: 'Latest healthcare research and findings'
        },
        {
          name: 'API Reference',
          href: '/api',
          icon: Settings,
          description: 'Developer API documentation'
        },
        {
          name: 'Support Center',
          href: '/support',
          icon: Users,
          description: '24/7 technical support and help'
        }
      ]
    },
    { name: 'Contact', href: '/contact', type: 'link' }
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-blue-950/80 backdrop-blur-md border-b border-blue-800/20 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-2xl font-bold gradient-text hover:scale-105 transition-transform duration-300"
            onClick={closeAllDropdowns}
          >
            Synthi-Ehealth
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.type === 'dropdown' ? (
                  <div className="relative">
                    <button
                      className="flex items-center space-x-1 text-blue-200 hover:text-blue-400 transition-colors duration-200 group"
                      onClick={() => handleDropdownToggle(item.name)}
                      onMouseEnter={() => setActiveDropdown(item.name)}
                    >
                      <span>{item.name}</span>
                      <ChevronDown 
                        className={`w-4 h-4 transition-transform duration-200 ${
                          activeDropdown === item.name ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {activeDropdown === item.name && item.items && ( // Add check for item.items
                      <div 
                        className="absolute top-full left-0 mt-2 w-80 bg-blue-950/95 backdrop-blur-md border border-blue-800/30 rounded-xl shadow-2xl overflow-hidden"
                        onMouseLeave={() => setActiveDropdown(null)}
                      >
                        <div className="p-2">
                          {item.items.map((subItem, index) => (
                            <Link
                              key={index}
                              href={subItem.href}
                              className="group flex items-start space-x-3 p-3 rounded-lg hover:bg-blue-900/50 transition-all duration-200"
                              onClick={closeAllDropdowns}
                            >
                              <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600/30 transition-colors duration-200">
                                <subItem.icon className="w-5 h-5 text-blue-400" />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-white group-hover:text-blue-300 transition-colors duration-200">
                                  {subItem.name}
                                </h4>
                                <p className="text-blue-300 text-sm group-hover:text-blue-200 transition-colors duration-200">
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
                    className="text-blue-200 hover:text-blue-400 transition-colors duration-200"
                    onClick={closeAllDropdowns}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            
            {/* CTA Button */}
            <button className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-500 shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>Get Started</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2 hover:bg-blue-800/30 rounded-lg transition-colors duration-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-blue-800/20">
            <nav className="flex flex-col space-y-2 pt-4">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.type === 'dropdown' ? (
                    <div>
                      <button
                        className="flex items-center justify-between w-full text-blue-200 hover:text-blue-400 transition-colors duration-200 p-3 rounded-lg hover:bg-blue-900/30"
                        onClick={() => handleDropdownToggle(`mobile-${item.name}`)}
                      >
                        <span className="font-medium">{item.name}</span>
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-200 ${
                            activeDropdown === `mobile-${item.name}` ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {/* Mobile Dropdown Items */}
                      {activeDropdown === `mobile-${item.name}` && item.items && ( // Add check for item.items
                        <div className="ml-4 mt-2 space-y-1">
                          {item.items.map((subItem, index) => (
                            <Link
                              key={index}
                              href={subItem.href}
                              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-900/30 transition-all duration-200"
                              onClick={closeAllDropdowns}
                            >
                              <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center">
                                <subItem.icon className="w-4 h-4 text-blue-400" />
                              </div>
                              <div>
                                <h4 className="font-medium text-blue-200 text-sm">
                                  {subItem.name}
                                </h4>
                                <p className="text-blue-400 text-xs">
                                  {subItem.description}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href || '#'} 
                      className="block text-blue-200 hover:text-blue-400 transition-colors duration-200 p-3 rounded-lg hover:bg-blue-900/30"
                      onClick={closeAllDropdowns}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              
              {/* Mobile CTA Button */}
              <button className="mt-4 w-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-500 shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>Get Started</span>
              </button>
            </nav>
          </div>
        )}
      </div>

      {/* Overlay pour fermer les dropdowns */}
      {activeDropdown && (
        <div 
          className="fixed inset-0 bg-transparent z-[-1]"
          onClick={closeAllDropdowns}
        />
      )}
    </header>
  );
};

export default Header;