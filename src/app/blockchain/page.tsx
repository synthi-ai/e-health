import type { Metadata } from 'next';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlockchainContent from "./BlockchainContent";

export const metadata: Metadata = {
  title: 'Blockchain & VeriCare — Trust Layer',
  description: 'VeriCare: the cryptographic trust layer powered by Hyperledger Fabric. Self-Sovereign Identity (SSI), on-chain consent, proof-of-act and hybrid storage for healthcare.',
  keywords: 'VeriCare, blockchain, Hyperledger Fabric, SSI, self-sovereign identity, healthcare blockchain, on-chain consent, cryptographic trust',
  alternates: { canonical: '/blockchain' },
  openGraph: {
    title: 'Blockchain & VeriCare — Trust Layer',
    description: 'VeriCare: the cryptographic trust layer powered by Hyperledger Fabric for healthcare.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blockchain & VeriCare — Trust Layer',
    description: 'VeriCare: the cryptographic trust layer powered by Hyperledger Fabric for healthcare.',
  },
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
