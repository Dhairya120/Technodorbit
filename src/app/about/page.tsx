import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { AboutPageShowcase } from "@/components/AboutPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { buildBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "About Website & Software Development Company in India | Techno Dorbit",
  description:
    "Learn how Techno Dorbit helps startups and enterprises across India build custom websites, Shopify & WordPress stores, CRM & ERP systems, mobile apps and SEO growth.",
  path: "/about",
  keywords: [
    "Website Development Company in India",
    "IT Company in India",
    "Software Development Agency India",
    "Techno Dorbit India",
  ],
});

export default function AboutPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Navbar />
      <AboutPageShowcase />
      <SiteFooter />
    </main>
  );
}
