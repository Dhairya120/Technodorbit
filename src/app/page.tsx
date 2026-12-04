import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { LogoMarquee } from "@/components/LogoMarquee";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { HowItWorks } from "@/components/HowItWorks";
import { ServicesHub } from "@/components/ServicesHub";
import { EngineeringAssurance } from "@/components/EngineeringAssurance";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />
      <HeroSection />
      <div className="relative z-10 overflow-x-clip bg-td-bg">
        <LogoMarquee />
        <FeatureShowcase />
        <HowItWorks />
        <ServicesHub />
        <EngineeringAssurance />
        <TestimonialsSection />
        <FaqSection />
      </div>
      <ClosingCtaSection />
      <SiteFooter />
    </main>
  );
}
