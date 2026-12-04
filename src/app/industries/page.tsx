import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { IndustriesPageShowcase } from "@/components/IndustriesPageShowcase";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Industries We Serve | Retail, B2B, Healthcare, SaaS & More | Techno Dorbit",
  description:
    "Discover how Techno Dorbit delivers custom websites, Shopify & WordPress stores, CRM, ERP software, mobile apps and marketing tailored to each industry.",
};

export default function IndustriesPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />
      <IndustriesPageShowcase />
      <SiteFooter />
    </main>
  );
}
