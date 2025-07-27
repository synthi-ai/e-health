'use client'

import React, { useEffect, useRef, useState } from 'react';
import { 
  Twitter, 
  Linkedin, 
  Github, 
  Mail, 
  MapPin, 
  Phone, 
  Globe, 
  Shield, 
  Zap, 
  Heart, 
  Database, 
  Brain, 
  Stethoscope,
  Rocket,
  Users,
  FileText,
  Settings,
  Award,
  Clock,
  ArrowUp,
  Send
} from 'lucide-react';

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [newsletter, setNewsletter] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    // Handle newsletter submission
    console.log('Newsletter subscription:', newsletter);
    setNewsletter('');
  };

  const footerSections = [
    {
      title: 'Healthcare Solutions',
      icon: Heart,
      links: [
        { name: 'EHR National System', href: '#ehr-national', icon: Database },
        { name: 'AI Diagnostic Engine', href: '#ai-diagnostics', icon: Brain },
        { name: 'Telemedicine Platform', href: '#telemedicine', icon: Stethoscope },
        { name: 'Space Medicine', href: '#space-medicine', icon: Rocket },
        { name: 'Preventive Care AI', href: '#preventive-care', icon: Shield },
        { name: 'Global Health Network', href: '#global-health', icon: Globe },
      ],
    },
    {
      title: 'Company',
      icon: Users,
      links: [
        { name: 'About Us', href: '#about', icon: Users },
        { name: 'Our Mission', href: '#mission', icon: Heart },
        { name: 'Technology', href: '#technology', icon: Zap },
        { name: 'Careers', href: '#careers', icon: Award },
        { name: 'News & Updates', href: '#news', icon: FileText },
        { name: 'Contact Us', href: '#contact', icon: Mail },
      ],
    },
    {
      title: 'Resources & Support',
      icon: Settings,
      links: [
        { name: 'Documentation', href: '#docs', icon: FileText },
        { name: 'API Reference', href: '#api', icon: Settings },
        { name: 'Research Papers', href: '#research', icon: Brain },
        { name: '24/7 Support', href: '#support', icon: Clock },
        { name: 'Privacy Policy', href: '#privacy', icon: Shield },
        { name: 'Terms of Service', href: '#terms', icon: FileText },
      ],
    },
  ];

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  const contactInfo = [
    { icon: MapPin, label: 'Headquarters', value: 'Douala, Cameroon' },
    { icon: Phone, label: 'Emergency Hotline', value: '+237 651869182' },
    { icon: Mail, label: 'General Inquiries', value: 'info@synthi-ehealth.com' },
    { icon: Globe, label: 'Global Presence', value: '47 Countries Worldwide' },
  ];

  const stats = [
    { value: '2.3M+', label: 'Active Patients', icon: Users },
    { value: '15.7K', label: 'Healthcare Facilities', icon: Heart },
    { value: '500M+', label: 'Data Points/Day', icon: Database },
    { value: '99.9%', label: 'System Uptime', icon: Shield },
  ];

  return (
    <footer className="bg-blue-950 py-16 border-t border-blue-800/20">
      <div className="container mx-auto px-6">
        {/* Stats Section
        <div className="py-12 mb-16 border-b border-blue-800/20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Transforming Healthcare Globally
            </h3>
            <p className="text-blue-200 text-lg">Real-time impact metrics from our healthcare solutions</p>
          </div>
         
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group bg-blue-900/30 backdrop-blur-sm border border-blue-800/30 rounded-xl p-6 hover:border-blue-600/50 transition-all duration-300 hover:scale-105 text-center"
              >
                <div className="mx-auto w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-500 transition-colors duration-300">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-blue-300 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>  */}

        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Company Info & Newsletter */}
          <div className="lg:col-span-2">
            <div className="bg-blue-900/30 backdrop-blur-sm border border-blue-800/30 rounded-2xl p-8">
              {/* Logo & Description */}
              <div className="mb-8">
                <div className="text-4xl font-bold gradient-text mb-4">
                  Synthi-Ehealth
                </div>
                <p className="text-blue-200 leading-relaxed text-lg">
                  Building the next generation of human aware healthcare from space to earth. 
                  Revolutionizing global health through innovative technology and AI-powered solutions.
                </p>
              </div>

              {/* Newsletter Subscription */}
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-blue-300 mb-4 flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-blue-400" />
                  <span>Stay Updated</span>
                </h4>
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type="email"
                      value={newsletter}
                      onChange={(e) => setNewsletter(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full px-4 py-3 bg-blue-800/30 border border-blue-600/30 rounded-xl text-white placeholder-blue-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <button
                    onClick={handleNewsletterSubmit}
                    className="group w-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-500 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2 shadow-lg hover:shadow-blue-500/25"
                  >
                    <span>Subscribe to Updates</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold text-blue-300 mb-4">Connect With Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="w-12 h-12 bg-blue-800/50 border border-blue-600/30 rounded-xl flex items-center justify-center hover:border-blue-500/50 hover:bg-blue-700/50 transition-all duration-300 hover:scale-110"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5 text-blue-400 hover:text-blue-300 transition-colors duration-300" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index} className="relative">
              <div className="bg-blue-900/20 border border-blue-800/20 rounded-xl p-6 h-full hover:border-blue-600/30 transition-all duration-300">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                    <section.icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-blue-300">
                    {section.title}
                  </h4>
                </div>
                
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="group flex items-center space-x-3 text-blue-200 hover:text-blue-400 transition-all duration-300 hover:translate-x-2"
                      >
                        <link.icon className="w-4 h-4 text-blue-500 group-hover:text-blue-400 transition-colors duration-300" />
                        <span>{link.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Information */}
        <div className="py-12 mb-12 border-t border-blue-800/20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((contact, index) => (
              <div
                key={index}
                className="group bg-blue-900/20 border border-blue-800/20 rounded-xl p-6 hover:border-blue-600/30 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-500 transition-colors duration-300">
                    <contact.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-300 mb-1 group-hover:text-blue-200 transition-colors">
                      {contact.label}
                    </h5>
                    <p className="text-blue-200 text-sm group-hover:text-blue-100 transition-colors">
                      {contact.value}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="py-8 border-t border-blue-800/20 text-center">
          <div className="bg-blue-900/20 border border-blue-800/20 rounded-xl p-6">
            <p className="text-blue-200 text-lg mb-4">
              &copy; 2025 <span className="text-white font-semibold">Dergote</span>. All rights reserved. 
              <span className="gradient-text font-medium ml-2">
                Building the future of healthcare.
              </span>
            </p>
            <div className="flex justify-center items-center space-x-6">
              <div className="flex items-center space-x-2 text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">System Status: Operational</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-400">
                <Shield className="w-4 h-4" />
                <span className="text-sm">Security: 256-bit Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-blue-600 to-cyan-400 text-white rounded-full flex items-center justify-center hover:from-blue-700 hover:to-cyan-500 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-blue-500/25 z-50"
          aria-label="Back to top"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </footer>
  );
};

export default Footer;