import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlockchainContent from "./BlockchainContent";

export const metadata = {
  title: 'Blockchain & VeriCare | Synthi-Ehealth',
  description: 'Couche de confiance cryptographique : identit\u00e9 SSI, consentement on-chain, preuve d\u2019acte et stockage hybride via Hyperledger.',
};

export default function BlockchainPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <BlockchainContent />
      <Footer />
    </main>
  );
}
