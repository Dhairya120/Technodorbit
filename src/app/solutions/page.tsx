import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { SolutionsPageShowcase } from "@/components/SolutionsPageShowcase";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Solutions | Web, eCommerce, CRM, ERP & Growth Stacks | Techno Dorbit",
  description:
    "Explore tailored digital solutions by business stage—custom websites, Shopify stores, WordPress corporate sites, custom CRM & ERP systems, mobile apps, branding and SEO.",
};

export default function SolutionsPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />
      <SolutionsPageShowcase />
      <SiteFooter />
    </main>
  );
}
