import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import LogoMarquee from "@/components/ui/LogoMarquee";
import ArchitectureSection from "@/components/sections/ArchitectureSection";
import SolutionsGridSection from "@/components/sections/SolutionsGridSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import StatsBarSection from "@/components/sections/StatsBarSection";
import WhoWeServePreview from "@/components/sections/WhoWeServePreview";
import ComparisonSection from "@/components/sections/ComparisonSection";
import FAQSection from "@/components/sections/FAQSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <LogoMarquee />
      <SolutionsGridSection />
      <BenefitsSection />
      <StatsBarSection />
      <ArchitectureSection />
      <WhoWeServePreview />
      <ComparisonSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
