import type { Metadata } from 'next';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: 'Contact — Get in Touch',
  description: 'Contact our team for a demo or to discuss your digital health project. We help governments and healthcare organizations deploy sovereign health infrastructure.',
  keywords: 'contact, NHDB, demo, digital health, consultation, request demo',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact — Get in Touch',
    description: 'Contact our team for a demo or to discuss your digital health project.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact — Get in Touch',
    description: 'Contact our team for a demo or to discuss your digital health project.',
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <ContactContent />
      <Footer />
    </main>
  );
}
