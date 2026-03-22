import type { Metadata } from 'next';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: 'About Us — Our Mission & Team',
  description: 'Building the Medical Truth Infrastructure for sovereign digital health transformation. Learn about our mission, values and the team behind NHDB.',
  keywords: 'NHDB, about, mission, digital health, medical truth infrastructure, healthcare team',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Us — Our Mission & Team',
    description: 'Building the Medical Truth Infrastructure for sovereign digital health transformation.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us — Our Mission & Team',
    description: 'Building the Medical Truth Infrastructure for sovereign digital health transformation.',
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <AboutContent />
      <Footer />
    </main>
  );
}
