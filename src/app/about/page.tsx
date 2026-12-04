import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { AboutPageShowcase } from "@/components/AboutPageShowcase";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "About Techno Dorbit | IT & Digital Solutions Company | India & Worldwide",
  description:
    "Learn how Techno Dorbit helps businesses in India and worldwide establish their digital presence, automate operations with CRM & ERP, and grow through web, mobile, SEO and marketing.",
  keywords: [
    "Techno Dorbit",
    "Website Development Company",
    "Digital Marketing Agency",
    "CRM Development",
    "ERP Solutions",
    "Application Development",
  ],
};

export default function AboutPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />
      <AboutPageShowcase />
      <SiteFooter />
    </main>
  );
}
