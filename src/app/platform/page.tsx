import type { Metadata } from 'next';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PlatformContent from "./PlatformContent";

export const metadata: Metadata = {
  title: 'Platform — 4-Layer Architecture',
  description: 'Discover the NHDB 4-layer architecture: National Program, SANUS data backbone, VeriCare trust layer and VITALIS application ecosystem.',
  keywords: 'NHDB, platform, architecture, SANUS, VeriCare, VITALIS, 4-layer, digital health platform',
  alternates: { canonical: '/platform' },
  openGraph: {
    title: 'Platform — 4-Layer Architecture',
    description: 'Discover the NHDB 4-layer architecture: National Program, SANUS, VeriCare and VITALIS.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Platform — 4-Layer Architecture',
    description: 'Discover the NHDB 4-layer architecture: National Program, SANUS, VeriCare and VITALIS.',
  },
};

export default function PlatformPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <PlatformContent />
      <Footer />
    </main>
  );
}
