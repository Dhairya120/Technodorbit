import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { LogoMarquee } from "@/components/LogoMarquee";
import { JsonLd } from "@/components/JsonLd";
import { FAQ_ITEMS } from "@/lib/faq";
import {
  buildFaqJsonLd,
  buildHomeServiceCatalogJsonLd,
  createPageMetadata,
} from "@/lib/seo";

// Split below-the-fold sections into separate JS chunks while keeping full SSR HTML for SEO
const FeatureShowcase = dynamic(() =>
  import("@/components/FeatureShowcase").then((m) => m.FeatureShowcase)
);
const HowItWorks = dynamic(() =>
  import("@/components/HowItWorks").then((m) => m.HowItWorks)
);
const ServicesHub = dynamic(() =>
  import("@/components/ServicesHub").then((m) => m.ServicesHub)
);
const EngineeringAssurance = dynamic(() =>
  import("@/components/EngineeringAssurance").then((m) => m.EngineeringAssurance)
);
const TestimonialsSection = dynamic(() =>
  import("@/components/TestimonialsSection").then((m) => m.TestimonialsSection)
);
const FaqSection = dynamic(() =>
  import("@/components/FaqSection").then((m) => m.FaqSection)
);
const ClosingCtaSection = dynamic(() =>
  import("@/components/ClosingCtaSection").then((m) => m.ClosingCtaSection)
);
const SiteFooter = dynamic(() =>
  import("@/components/SiteFooter").then((m) => m.SiteFooter)
);

export const metadata: Metadata = createPageMetadata({
  title:
    "Website Development Company in India | Custom Web, Shopify, CRM, ERP & SEO | Techno Dorbit",
  description:
    "Best website development company in India offering custom website design, Shopify & WordPress stores, CRM & ERP software, mobile apps, SEO services and digital marketing pan-India.",
  path: "/",
  keywords: [
    "Website Development Company in India",
    "Best Web Development Company India",
    "Custom Website Design India",
    "CRM Software Company India",
    "ERP Development Company India",
    "SEO Agency in India",
  ],
});

export default function HomePage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildFaqJsonLd(FAQ_ITEMS)} />
      <JsonLd data={buildHomeServiceCatalogJsonLd()} />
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
