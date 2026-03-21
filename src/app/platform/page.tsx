import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PlatformContent from "./PlatformContent";

export const metadata = {
  title: 'Plateforme | Synthi-Ehealth \u2014 Le Mod\u00e8le des 4 Couches',
  description: 'D\u00e9couvrez l\u2019architecture en 4 couches de NHDB : Programme National, SANUS, VeriCare et VITALIS.',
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
