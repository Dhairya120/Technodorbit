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
  title: "Websites, CRM & Branding Portfolio | Techno Dorbit",
  description:
    "Explore live client websites, eCommerce stores, enterprise CRM platforms, interactive 3D brochures and custom brand logo identities by Techno Dorbit.",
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
