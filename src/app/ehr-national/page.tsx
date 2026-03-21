import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EHRContent from "./EHRContent";

export const metadata = {
  title: 'EHR National | Synthi-Ehealth',
  description: 'Dossier de Sant\u00e9 \u00c9lectronique National avec int\u00e9gration FHIR R4/R5, interop\u00e9rabilit\u00e9 native et architecture event-driven.',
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
