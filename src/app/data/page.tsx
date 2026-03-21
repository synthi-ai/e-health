import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DataContent from "./DataContent";

export const metadata = {
  title: 'Data | Synthi-Ehealth — Health Data Infrastructure',
  description: 'SANUS is the operational data backbone powering real-time health data processing, FHIR-native interoperability and privacy-preserving analytics at national scale.',
};

export default function DataPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <DataContent />
      <Footer />
    </main>
  );
}
