import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhoWeServeContent from "./WhoWeServeContent";

export const metadata = {
  title: 'Qui Nous Servons | Synthi-Ehealth',
  description: 'NHDB s\u2019adresse \u00e0 l\u2019ensemble de l\u2019\u00e9cosyst\u00e8me sant\u00e9 : gouvernements, h\u00f4pitaux, laboratoires, patients, chercheurs et assureurs.',
};

export default function WhoWeServePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <WhoWeServeContent />
      <Footer />
    </main>
  );
}
