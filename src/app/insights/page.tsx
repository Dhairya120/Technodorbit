import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { InsightsPageShowcase } from "@/components/InsightsPageShowcase";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Insights & Digital Guides | Web, CRM, ERP, SEO & FAQ | Techno Dorbit",
  description:
    "Practical guides and client FAQs from Techno Dorbit covering custom websites, WordPress, Shopify, CRM & ERP software, SEO, Google & Meta Ads and branding.",
};

export default function InsightsPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />
      <InsightsPageShowcase />
      <SiteFooter />
    </main>
  );
}
