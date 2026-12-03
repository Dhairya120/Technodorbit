import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHero } from "@/components/InnerPageHero";
import { ServicesDirectoryClient } from "@/components/ServicesDirectoryClient";
import { InnerCtaBanner } from "@/components/InnerCtaBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SERVICES_OVERVIEW_COPY } from "@/lib/innerPages";

export const metadata: Metadata = {
  title: "Services | Websites, Shopify, WordPress, CRM, ERP, SEO & Digital Marketing | Techno Dorbit",
  description:
    "Explore all 10 core services by Techno Dorbit: Custom Website Development, WordPress, Shopify, CRM, ERP, SEO Services, Graphic Design, Digital Marketing, Animated Videos and Application Development.",
  keywords: [
    "Website Development Company",
    "Custom Website Development",
    "WordPress Development Services",
    "Shopify Development Services",
    "CRM Development",
    "ERP Solutions",
    "SEO Services",
    "Graphic Design Services",
    "Digital Marketing Agency",
    "Application Development",
  ],
};

export default function ServicesPage() {
  return (
    <main id="top" className="relative min-h-screen bg-[#070B13] text-[#F4F8FF]">
      <Navbar />

      <InnerPageHero
        eyebrow={SERVICES_OVERVIEW_COPY.eyebrow}
        title={SERVICES_OVERVIEW_COPY.headline}
        description={SERVICES_OVERVIEW_COPY.description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        actions={
          <>
            <Link
              href="/contact"
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F4F8FF] px-6 text-[15px] font-medium text-[#070B13] shadow-[0_14px_34px_rgba(3,7,18,0.45)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(0,217,255,0.28)]"
            >
              <span>Start a Project</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#F4F8FF]/14 bg-[#0B1220] px-6 text-[14.5px] font-medium text-[#F4F8FF]/85 transition-colors duration-200 hover:border-[#00D9FF]/45 hover:text-[#F4F8FF]"
            >
              About Techno Dorbit
            </Link>
          </>
        }
      />

      <ServicesDirectoryClient />

      {/* Integrated Ecosystem Explainer */}
      <section className="relative border-t border-[#F4F8FF]/[0.06] bg-[#070B13] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
            <div>
              <h2 className="text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-[#F4F8FF] sm:text-[38px]">
                Every service works better when connected together
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-[#F4F8FF]/68">
                Instead of coordinating separate freelancers for web design, custom software, branding and ads, you gain one team keeping design, performance and marketing aligned.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[20px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#00D9FF]">
                  Step 01
                </span>
                <h3 className="mt-2 text-[17px] font-medium text-[#F4F8FF]">
                  Build Your Presence
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#F4F8FF]/62">
                  Custom websites, WordPress corporate pages, Shopify stores and cohesive logo &amp; brand identity.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#00E6B8]">
                  Step 02
                </span>
                <h3 className="mt-2 text-[17px] font-medium text-[#F4F8FF]">
                  Automate Operations
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#F4F8FF]/62">
                  Custom CRM sales pipelines, ERP inventory systems and scalable mobile business applications.
                </p>
              </div>

              <div className="rounded-[20px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#00D9FF]">
                  Step 03
                </span>
                <h3 className="mt-2 text-[17px] font-medium text-[#F4F8FF]">
                  Grow Online Reach
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#F4F8FF]/62">
                  Technical SEO, Google Ads, Meta Ads, brochures/creatives and 2D animated explainer videos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InnerCtaBanner />
      <SiteFooter />
    </main>
  );
}
