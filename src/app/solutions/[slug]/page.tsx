import { notFound } from 'next/navigation';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SolutionDetail from "./SolutionDetail";

const solutionData: Record<string, { title: string; description: string }> = {
  care: { title: 'Care Delivery', description: 'Complete clinical care management' },
  diagnostic: { title: 'Diagnostic', description: 'Integrated diagnostic solutions' },
  'public-health': { title: 'Public Health', description: 'Surveillance and public health' },
  citizen: { title: 'Citizen Portal', description: 'VITALIS citizen portal' },
};

export function generateStaticParams() {
  return Object.keys(solutionData).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const data = solutionData[params.slug];
  if (!data) return {};
  return {
    title: `${data.title} | Solutions | Synthi-Ehealth`,
    description: data.description,
  };
}

export default function SolutionPage({ params }: { params: { slug: string } }) {
  if (!solutionData[params.slug]) notFound();

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <SolutionDetail slug={params.slug} />
      <Footer />
    </main>
  );
}
