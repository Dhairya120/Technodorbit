import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PolicyPageShowcase } from "@/components/PolicyPageShowcase";
import { SiteFooter } from "@/components/SiteFooter";
import { POLICY_DOCUMENTS } from "@/lib/policies";
import { createPageMetadata } from "@/lib/seo";

const policy = POLICY_DOCUMENTS["terms-and-conditions"];

export const metadata: Metadata = createPageMetadata({
  title: policy.seoTitle,
  description: policy.seoDescription,
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />
      <PolicyPageShowcase policy={policy} />
      <SiteFooter />
    </main>
  );
}
