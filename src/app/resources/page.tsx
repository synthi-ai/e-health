import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ResourcesContent from "./ResourcesContent";

export const metadata = {
  title: 'Ressources | Synthi-Ehealth',
  description: 'Documentation technique, guides d\u2019int\u00e9gration, livre blanc et support pour la plateforme NHDB.',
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
