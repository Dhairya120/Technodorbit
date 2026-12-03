import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHero } from "@/components/InnerPageHero";
import { InnerCtaBanner } from "@/components/InnerCtaBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceLogoMark } from "@/components/ServiceLogos";
import {
  SERVICE_DETAIL_PAGES,
  getServiceBySlug,
} from "@/lib/innerPages";

export function generateStaticParams() {
  return SERVICE_DETAIL_PAGES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {
      title: "Service Not Found | Techno Dorbit",
    };
  }
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
  };
}

export default async function ServiceDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main id="top" className="relative min-h-screen bg-[#070B13] text-[#F4F8FF]">
      <Navbar />

      <InnerPageHero
        eyebrow={service.eyebrow}
        title={service.headline}
        description={service.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
        actions={
          <>
            <Link
              href={`/contact?service=${encodeURIComponent(service.name)}`}
              className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F4F8FF] px-6 text-[15px] font-medium text-[#070B13] shadow-[0_14px_34px_rgba(3,7,18,0.45)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(0,217,255,0.28)]"
            >
              <span>Start a Project</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#F4F8FF]/14 bg-[#0B1220] px-6 text-[14.5px] font-medium text-[#F4F8FF]/85 transition-colors duration-200 hover:border-[#00D9FF]/45 hover:text-[#F4F8FF]"
            >
              View All 10 Services
            </Link>
          </>
        }
        aside={
          <div className="relative overflow-hidden rounded-[26px] border border-[#00D9FF]/20 bg-[#0B1220] p-6 shadow-[0_24px_60px_rgba(3,7,18,0.75)] sm:p-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/60 to-transparent"
            />
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#00D9FF]/30 bg-[#070B13] p-3">
                <ServiceLogoMark id={service.logoId} className="size-full" />
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#00E6B8]">
                  Service {service.number} &middot; {service.category}
                </p>
                <p className="mt-0.5 text-[20px] font-medium tracking-[-0.02em] text-[#F4F8FF]">
                  {service.name}
                </p>
              </div>
            </div>
            <p className="mt-5 border-t border-[#F4F8FF]/[0.07] pt-4 text-[14.5px] leading-[1.65] text-[#F4F8FF]/72">
              {service.outcomeFocus}
            </p>
          </div>
        }
      />

      {/* Core Deliverables */}
      <section
        aria-labelledby="deliverables-heading"
        className="relative bg-[#070B13] py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[680px]">
            <h2
              id="deliverables-heading"
              className="text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-[#F4F8FF] sm:text-[38px]"
            >
              What is included in {service.name}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#F4F8FF]/66">
              Every project is structured around business clarity, responsive presentation and dependable everyday performance.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {service.deliverables.map((item) => (
              <div
                key={item.title}
                className="relative overflow-hidden rounded-[22px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/40 to-transparent"
                />
                <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#F4F8FF]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#F4F8FF]/68">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It Helps & Delivery Steps */}
      <section className="relative border-y border-[#F4F8FF]/[0.06] bg-[#090F1B] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 className="text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-[#F4F8FF] sm:text-[34px]">
                Who this service is built for
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#F4F8FF]/66">
                Tailored for Indian and international businesses looking for practical execution without unnecessary complexity.
              </p>

              <ul className="mt-6 flex flex-col gap-3.5">
                {service.idealFor.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-[#F4F8FF]/84"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4.5 shrink-0 text-[#00E6B8]"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-[#F4F8FF] sm:text-[34px]">
                How we deliver {service.shortName}
              </h2>
              <div className="mt-6 grid gap-4">
                {service.workflowSteps.map((step) => (
                  <div
                    key={step.step}
                    className="flex gap-4 rounded-[20px] border border-[#F4F8FF]/[0.08] bg-[#070B13] p-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#00D9FF]/35 bg-[#0D1627] text-[12px] font-semibold text-[#00D9FF]">
                      {step.step}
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
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      <section className="relative bg-[#070B13] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="text-[26px] font-normal leading-[1.14] tracking-[-0.03em] text-[#F4F8FF] sm:text-[34px]">
            Common questions about {service.shortName}
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[20px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-6"
              >
                <h3 className="text-[16px] font-medium leading-[1.45] text-[#F4F8FF]">
                  {faq.question}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-[#F4F8FF]/68">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          {/* Related Services Internal Links */}
          <div className="mt-16 border-t border-[#F4F8FF]/[0.06] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[24px] font-normal tracking-[-0.025em] text-[#F4F8FF] sm:text-[30px]">
                Complementary services
              </h2>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#00D9FF] hover:text-[#00E6B8]"
              >
                <span>Browse all 10 services</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-[20px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-5 transition-colors duration-200 hover:border-[#00D9FF]/35 hover:bg-[#0E1729]"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F4F8FF]/12 bg-[#070B13] p-1.5">
                        <ServiceLogoMark id={rel.logoId} className="size-full" />
                      </span>
                      <span className="text-[16px] font-medium text-[#F4F8FF]">
                        {rel.name}
                      </span>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-[1.6] text-[#F4F8FF]/64">
                      {rel.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#00D9FF] group-hover:text-[#00E6B8]">
                    <span>View service</span>
                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <InnerCtaBanner
        heading={`Ready to plan your ${service.shortName} project?`}
        subtitle="Tell Techno Dorbit about your business requirements. Our team works with clients in India and worldwide and replies with a clear, practical scope."
        serviceParam={service.name}
      />

      <SiteFooter />
    </main>
  );
}
