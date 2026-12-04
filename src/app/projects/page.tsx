import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ProjectsPageShowcase } from "@/components/ProjectsPageShowcase";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Projects & Architecture Blueprints | Websites, Stores, CRM & ERP | Techno Dorbit",
  description:
    "Explore Techno Dorbit capability showcases and architectural blueprints across custom websites, Shopify & WordPress stores, CRM, ERP, mobile apps, branding and marketing.",
};

export default function ProjectsPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />
      <ProjectsPageShowcase />
      <SiteFooter />
    </main>
  );
}
