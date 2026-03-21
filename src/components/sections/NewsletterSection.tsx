"use client";

import { useState } from 'react';
import { Send } from 'lucide-react';
import { useTranslation } from '@/i18n/context';

const NewsletterSection = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');

  return (
    <section className="py-16 bg-gray-50 border-t border-gray-100">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('newsletter.title')}</h3>
        <p className="text-gray-500 mb-6">{t('newsletter.subtitle')}</p>
        <form
          onSubmit={(e) => { e.preventDefault(); setEmail(''); }}
          className="flex gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('newsletter.placeholder')}
            className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-[#042aff] focus:ring-1 focus:ring-[#042aff]"
            required
          />
          <button
            type="submit"
            className="btn-primary !px-6"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t('newsletter.button')}</span>
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;
