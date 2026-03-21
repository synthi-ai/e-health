import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutContent from "./AboutContent";

export const metadata = {
  title: '\u00c0 Propos | Synthi-Ehealth',
  description: 'Notre mission : construire l\u2019Infrastructure de V\u00e9rit\u00e9 M\u00e9dicale pour la transformation digitale de la sant\u00e9.',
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
