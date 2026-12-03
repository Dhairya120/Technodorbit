import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHero } from "@/components/InnerPageHero";
import { InnerCtaBanner } from "@/components/InnerCtaBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { ASSURANCE_PILLARS } from "@/lib/assurance";
import { ABOUT_PAGE_COPY, SERVICE_DETAIL_PAGES } from "@/lib/innerPages";

export const metadata: Metadata = {
  title: "About Techno Dorbit | IT & Digital Solutions Company | India & Worldwide",
  description:
    "Learn how Techno Dorbit helps businesses in India and worldwide establish their digital presence, automate operations with CRM & ERP, and grow through web, mobile, SEO and marketing.",
  keywords: [
    "Techno Dorbit",
    "Website Development Company",
    "Digital Marketing Agency",
    "CRM Development",
    "ERP Solutions",
    "Application Development",
  ],
};

export default function AboutPage() {
  return (
    <main id="top" className="relative min-h-screen bg-[#070B13] text-[#F4F8FF]">
      <Navbar />

      <InnerPageHero
        eyebrow={ABOUT_PAGE_COPY.eyebrow}
        title={ABOUT_PAGE_COPY.headline}
        description={ABOUT_PAGE_COPY.description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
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
              href="/services"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#F4F8FF]/14 bg-[#0B1220] px-6 text-[14.5px] font-medium text-[#F4F8FF]/85 transition-colors duration-200 hover:border-[#00D9FF]/45 hover:text-[#F4F8FF]"
            >
              Explore All 10 Services
            </Link>
          </>
        }
      />

      {/* How We Help Businesses */}
      <section className="relative bg-[#070B13] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[700px]">
            <h2 className="text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-[#F4F8FF] sm:text-[38px]">
              {ABOUT_PAGE_COPY.pillarsHeading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#F4F8FF]/66">
              Our goal is to be a dependable long-term technology and creative partner for businesses of all sizes.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
            {ABOUT_PAGE_COPY.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="relative overflow-hidden rounded-[22px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/45 to-transparent"
                />
                <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[#F4F8FF]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#F4F8FF]/68">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process & Who We Work With */}
      <section className="relative border-y border-[#F4F8FF]/[0.06] bg-[#090F1B] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <div>
              <h2 className="text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-[#F4F8FF] sm:text-[36px]">
                {ABOUT_PAGE_COPY.processHeading}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#F4F8FF]/66">
                {ABOUT_PAGE_COPY.processSubtitle}
              </p>

              <div className="mt-8 grid gap-4">
                {ABOUT_PAGE_COPY.steps.map((step) => (
                  <div
                    key={step.number}
                    className="flex gap-4 rounded-[20px] border border-[#F4F8FF]/[0.08] bg-[#070B13] p-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#00D9FF]/35 bg-[#0D1627] text-[12px] font-semibold text-[#00D9FF]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-medium text-[#F4F8FF]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#F4F8FF]/66">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-[#F4F8FF] sm:text-[36px]">
                {ABOUT_PAGE_COPY.audienceHeading}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#F4F8FF]/66">
                Whether launching your first business site or automating complex multi-team workflows, we tailor every scope thoughtfully.
              </p>

              <ul className="mt-7 flex flex-col gap-3.5 rounded-[22px] border border-[#F4F8FF]/[0.08] bg-[#070B13] p-6">
                {ABOUT_PAGE_COPY.audienceList.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14.5px] leading-[1.58] text-[#F4F8FF]/84"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4.5 shrink-0 text-[#00E6B8]"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Businesses Choose Us + All 10 Core Services Quick Links */}
      <section className="relative bg-[#070B13] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-[#F4F8FF] sm:text-[38px]">
            Why ambitious teams choose Techno Dorbit
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {ASSURANCE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-[20px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-6"
              >
                <h3 className="text-[17px] font-medium text-[#F4F8FF]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.62] text-[#F4F8FF]/66">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-[24px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-[20px] font-medium text-[#F4F8FF]">
                  All 10 Core Services
                </h3>
                <p className="mt-1 text-[14px] text-[#F4F8FF]/62">
                  Click any service to explore exact deliverables and scope.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#00D9FF] hover:text-[#00E6B8]"
              >
                <span>Open Services Directory</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {SERVICE_DETAIL_PAGES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="rounded-full border border-[#F4F8FF]/12 bg-[#070B13] px-4 py-2 text-[13.5px] text-[#F4F8FF]/84 transition-colors duration-200 hover:border-[#00D9FF]/45 hover:text-[#00D9FF]"
                >
                  {svc.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <InnerCtaBanner />
      <SiteFooter />
    </main>
  );
}
