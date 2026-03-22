import type { Metadata } from 'next';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhoWeServeContent from "./WhoWeServeContent";

export const metadata: Metadata = {
  title: 'Who We Serve — Healthcare Ecosystem',
  description: 'NHDB serves the entire healthcare ecosystem: governments, hospitals, laboratories, patients, researchers and insurers. Sovereign digital health for all stakeholders.',
  keywords: 'who we serve, healthcare ecosystem, governments, hospitals, laboratories, patients, researchers, insurers',
  alternates: { canonical: '/who-we-serve' },
  openGraph: {
    title: 'Who We Serve — Healthcare Ecosystem',
    description: 'NHDB serves the entire healthcare ecosystem: governments, hospitals, laboratories, patients, researchers and insurers.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Who We Serve — Healthcare Ecosystem',
    description: 'NHDB serves the entire healthcare ecosystem: governments, hospitals, patients and researchers.',
  },
};

export default function WhoWeServePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <WhoWeServeContent />
      <Footer />
    </main>
  );
}
