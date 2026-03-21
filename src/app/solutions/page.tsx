import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SolutionsOverview from "./SolutionsOverview";

export const metadata = {
  title: 'Solutions | Synthi-Ehealth \u2014 Solutions par Domaine',
  description: 'D\u00e9couvrez nos solutions par domaine m\u00e9tier : Soins, Diagnostic, Sant\u00e9 Publique et Citoyen.',
};

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <SolutionsOverview />
      <Footer />
    </main>
  );
}
