import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { IndustriesPageShowcase } from "@/components/IndustriesPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Industries We Serve Across India | Techno Dorbit",
  description:
    "Custom websites, Shopify stores, WordPress portals, CRM & ERP software for retail, B2B, healthcare, AgriTech & SaaS companies across India.",
  path: "/industries",
  keywords: [
    "Industry Software Development India",
    "eCommerce Website Builders India",
    "Healthcare & B2B Web Design India",
    "AgriTech CRM Software India",
  ],
});

export default function IndustriesPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <Navbar />
      <IndustriesPageShowcase />
      <SiteFooter />
    </main>
  );
}
