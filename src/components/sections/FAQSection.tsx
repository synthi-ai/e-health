"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useTranslation } from '@/i18n/context';

const FAQSection = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState<number | null>(null);

  const items = t('faq.items') as unknown as Array<{
    question: string;
    answer: string;
  }>;

  return (
    <section className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title={t('faq.title')} />

        <div className="max-w-3xl mx-auto space-y-3">
          {items?.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                onClick={() => setOpen(open === index ? null : index)}
              >
                <span className="text-gray-900 font-medium pr-4">{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                    open === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {open === index && (
                <div className="px-6 pb-6 pt-0">
                  <p className="text-gray-500 leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
