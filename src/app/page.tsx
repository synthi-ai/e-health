import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import LogoMarquee from "@/components/ui/LogoMarquee";
import ArchitectureSection from "@/components/sections/ArchitectureSection";
import SolutionsGridSection from "@/components/sections/SolutionsGridSection";
import StatsBarSection from "@/components/sections/StatsBarSection";
import WhoWeServePreview from "@/components/sections/WhoWeServePreview";
import ComparisonSection from "@/components/sections/ComparisonSection";
import CTABanner from "@/components/ui/CTABanner";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <LogoMarquee />
      <ArchitectureSection />
      <SolutionsGridSection />
      <StatsBarSection />
      <WhoWeServePreview />
      <ComparisonSection />
      <CTABanner
        title="Pr\u00eat \u00e0 moderniser votre"
        titleAccent="infrastructure sant\u00e9 ?"
        subtitle="D\u00e9couvrez comment NHDB peut transformer votre syst\u00e8me de sant\u00e9 avec une s\u00e9curit\u00e9, tra\u00e7abilit\u00e9 et interop\u00e9rabilit\u00e9 sans pr\u00e9c\u00e9dent."
      />
      <Footer />
    </main>
  );
}
