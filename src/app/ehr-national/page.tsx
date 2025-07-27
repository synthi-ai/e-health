import Footer from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import EHRNationalSection from "@/components/sections/EHRNationalSection";



export default function EHRNationalPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20"> {/* Espacement pour le header fixe */}
        <EHRNationalSection />
      </div>
      <Footer />
    </main>
  )
}