import type { Metadata } from 'next';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DataContent from "./DataContent";

export const metadata: Metadata = {
  title: 'SANUS — Health Data Infrastructure',
  description: 'SANUS is the operational data backbone powering real-time health data processing, FHIR-native interoperability and privacy-preserving analytics at national scale.',
  keywords: 'SANUS, health data, data infrastructure, FHIR, interoperability, event-driven, real-time processing, health analytics',
  alternates: { canonical: '/data' },
  openGraph: {
    title: 'SANUS — Health Data Infrastructure',
    description: 'SANUS: the operational data backbone for real-time health data processing at national scale.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SANUS — Health Data Infrastructure',
    description: 'SANUS: the operational data backbone for real-time health data processing at national scale.',
  },
};

export default function DataPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <DataContent />
      <Footer />
    </main>
  );
}
