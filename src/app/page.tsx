import Footer from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import EHRNationalSection from "@/components/sections/EHRNationalSection";
import HeroSection from "@/components/sections/HeroSection";
import MissionSection from "@/components/sections/MissionSection";
import SolutionsSection from "@/components/sections/SolutionsSection";
import TechnologySection from "@/components/sections/TechnologySection";



export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <MissionSection />
      <EHRNationalSection />
      <TechnologySection />
      <SolutionsSection />
     {/*} <CTASection />*/}
      <Footer />
    </main>
  )
}