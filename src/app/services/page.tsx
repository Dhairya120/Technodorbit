import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ServicesPageShowcase } from "@/components/ServicesPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import {
  buildBreadcrumbJsonLd,
  buildHomeServiceCatalogJsonLd,
  createPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "Web Development, Shopify, CRM, ERP & SEO Services in India | Techno Dorbit",
  description:
    "Full-service IT agency in India providing custom website development, WordPress, Shopify stores, CRM & ERP software, mobile apps, SEO, graphic design, digital marketing & animated videos.",
  path: "/services",
  keywords: [
    "Web Development Services India",
    "Shopify Development Company India",
    "WordPress Agency India",
    "CRM Software Development India",
    "SEO Company India",
  ],
});

export default function ServicesPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildHomeServiceCatalogJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <Navbar />
      <ServicesPageShowcase />
      <SiteFooter />
    </main>
  );
}
