import { notFound } from 'next/navigation';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SolutionDetail from "./SolutionDetail";

const solutionData: Record<string, { title: string; description: string }> = {
  soins: { title: 'Soins', description: 'Gestion compl\u00e8te des soins cliniques' },
  diagnostic: { title: 'Diagnostic', description: 'Solutions de diagnostic int\u00e9gr\u00e9es' },
  'sante-publique': { title: 'Sant\u00e9 Publique', description: 'Surveillance et sant\u00e9 publique' },
  citoyen: { title: 'Citoyen', description: 'Portail citoyen VITALIS' },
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
  if (!solutionData[params.slug]) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Header />
      <SolutionDetail slug={params.slug} />
      <Footer />
    </main>
  );
}
