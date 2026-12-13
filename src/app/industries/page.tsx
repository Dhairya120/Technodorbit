import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { IndustriesPageShowcase } from "@/components/IndustriesPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "Industries We Serve in India | Retail, B2B, Healthcare, AgriTech & SaaS | Techno Dorbit",
  description:
    "Industry-specific custom websites, Shopify stores, WordPress portals, CRM, ERP software, mobile apps and SEO built for businesses across India and worldwide.",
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
