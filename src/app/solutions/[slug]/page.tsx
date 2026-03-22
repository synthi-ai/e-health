import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SolutionDetail from "./SolutionDetail";

const solutionData: Record<string, { title: string; description: string; keywords: string }> = {
  care: {
    title: 'Care Delivery',
    description: 'Complete clinical care management with consultation, care plan and emergency microservices. FHIR-native patient records and real-time coordination.',
    keywords: 'care delivery, clinical care, consultation, care plan, emergency, FHIR, patient records',
  },
  diagnostic: {
    title: 'Diagnostic Solutions',
    description: 'Integrated diagnostic workflows unifying laboratories, pharmacies and imaging centers. Real-time lab results, e-prescriptions and DICOM imaging.',
    keywords: 'diagnostics, laboratory, pharmacy, imaging, DICOM, e-prescription, lab results',
  },
  'public-health': {
    title: 'Public Health',
    description: 'Real-time epidemiological surveillance, national vaccination records and medical research analytics at country scale.',
    keywords: 'public health, epidemiology, surveillance, vaccination, medical research, health analytics',
  },
  citizen: {
    title: 'Citizen Portal — VITALIS',
    description: 'Sovereign patient portal with teleconsultation, personal health records, dynamic consent and IoT wellness monitoring.',
    keywords: 'citizen portal, VITALIS, telemedicine, patient portal, SSI, wellness, IoT health',
  },
};

export function generateStaticParams() {
  return Object.keys(solutionData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = solutionData[slug];
  if (!data) return {};
  return {
    title: `${data.title} — Solutions`,
    description: data.description,
    keywords: data.keywords,
    alternates: { canonical: `/solutions/${slug}` },
    openGraph: {
      title: `${data.title} — Solutions`,
      description: data.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${data.title} — Solutions`,
      description: data.description,
    },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!solutionData[slug]) notFound();

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <SolutionDetail slug={slug} />
      <Footer />
    </main>
  );
}
