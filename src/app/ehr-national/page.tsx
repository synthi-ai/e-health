import type { Metadata } from 'next';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EHRContent from "./EHRContent";

export const metadata: Metadata = {
  title: 'National Electronic Health Record',
  description: 'National Electronic Health Record with FHIR R4/R5 integration, native interoperability and event-driven architecture for unified patient data.',
  keywords: 'EHR, electronic health record, FHIR R4, FHIR R5, interoperability, event-driven, patient data, national health record',
  alternates: { canonical: '/ehr-national' },
  openGraph: {
    title: 'National Electronic Health Record',
    description: 'National EHR with FHIR R4/R5 integration and native interoperability.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'National Electronic Health Record',
    description: 'National EHR with FHIR R4/R5 integration and native interoperability.',
  },
};

export default function EHRNationalPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <EHRContent />
      <Footer />
    </main>
  );
}
