import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ProjectsPageShowcase } from "@/components/ProjectsPageShowcase";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import {
  buildBreadcrumbJsonLd,
  buildProjectsCollectionJsonLd,
  createPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "Portfolio | Websites, Custom CRM, Brochures & Brand Design in India | Techno Dorbit",
  description:
    "Explore real websites, eCommerce stores, enterprise CRM platforms, interactive 3D brochures and custom brand logo identities engineered by Techno Dorbit for Indian and global clients.",
  path: "/projects",
  keywords: [
    "Website Development Portfolio India",
    "Custom CRM Portfolio",
    "eCommerce Website Design Portfolio India",
    "Brochure & Logo Design Portfolio India",
  ],
});

export default function ProjectsPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <JsonLd data={buildProjectsCollectionJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <Navbar />
      <ProjectsPageShowcase />
      <SiteFooter />
    </main>
  );
}
