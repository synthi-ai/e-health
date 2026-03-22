import type { Metadata } from 'next';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ResourcesContent from "./ResourcesContent";

export const metadata: Metadata = {
  title: 'Resources — Documentation & Guides',
  description: 'Technical documentation, integration guides, whitepaper and support for the NHDB platform. Everything you need to get started.',
  keywords: 'resources, documentation, integration guide, whitepaper, NHDB, technical docs, FAQ, support',
  alternates: { canonical: '/resources' },
  openGraph: {
    title: 'Resources — Documentation & Guides',
    description: 'Technical documentation, integration guides and support for the NHDB platform.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resources — Documentation & Guides',
    description: 'Technical documentation, integration guides and support for the NHDB platform.',
  },
};

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <ResourcesContent />
      <Footer />
    </main>
  );
}
