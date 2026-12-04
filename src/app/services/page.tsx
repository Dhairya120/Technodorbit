import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ServicesPageShowcase } from "@/components/ServicesPageShowcase";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title:
    "Services | Websites, Shopify, WordPress, CRM, ERP, SEO & Digital Marketing | Techno Dorbit",
  description:
    "Explore all 10 core services by Techno Dorbit: Custom Website Development, WordPress, Shopify, CRM, ERP, SEO Services, Graphic Design, Digital Marketing, Animated Videos and Application Development.",
  keywords: [
    "Website Development Company",
    "Custom Website Development",
    "WordPress Development Services",
    "Shopify Development Services",
    "CRM Development",
    "ERP Solutions",
    "SEO Services",
    "Graphic Design Services",
    "Digital Marketing Agency",
    "Application Development",
  ],
};

export default function ServicesPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />
      <ServicesPageShowcase />
      <SiteFooter />
    </main>
  );
}
