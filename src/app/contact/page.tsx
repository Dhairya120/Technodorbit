import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Globe2, Mail, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InnerPageHero } from "@/components/InnerPageHero";
import { ContactConsultationForm } from "@/components/ContactConsultationForm";
import { SiteFooter } from "@/components/SiteFooter";
import { CONTACT_PAGE_COPY } from "@/lib/innerPages";

export const metadata: Metadata = {
  title: "Contact & Start a Project | Techno Dorbit — India & Global",
  description:
    "Start your custom website, WordPress, Shopify, CRM, ERP, mobile app, SEO, graphic design, digital marketing or animated video project with Techno Dorbit.",
  keywords: [
    "Contact Techno Dorbit",
    "Start a Digital Project",
    "Website Development Company India",
    "Digital Marketing Agency Contact",
  ],
};

function ChannelIcon({ id }: { id: string }) {
  if (id === "email") return <Mail className="size-5 text-td-cyan" aria-hidden="true" />;
  if (id === "phone") return <Phone className="size-5 text-td-aqua" aria-hidden="true" />;
  return <Globe2 className="size-5 text-td-cyan" aria-hidden="true" />;
}

export default function ContactPage() {
  return (
    <main id="top" className="relative min-h-screen bg-td-bg text-td-ink">
      <Navbar />

      <InnerPageHero
        eyebrow={CONTACT_PAGE_COPY.eyebrow}
        title={CONTACT_PAGE_COPY.headline}
        description={CONTACT_PAGE_COPY.description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="relative bg-td-bg pb-24 pt-10 sm:pb-32">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-14">
            {/* Direct Contact Channels */}
            <div className="flex flex-col gap-4">
              {CONTACT_PAGE_COPY.channels.map((channel) => {
                const isExternal = channel.href.startsWith("https://");
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-start justify-between gap-4 rounded-[22px] border border-td-ink/[0.1] bg-td-panel p-6 shadow-[var(--td-card-shadow)] transition-all duration-200 hover:border-td-cyan/45 hover:bg-td-navy-alt"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-td-ink/12 bg-td-bg">
                        <ChannelIcon id={channel.id} />
                      </span>
                      <div>
                        <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-td-ink/55">
                          {channel.label}
                        </p>
                        <p className="mt-1 text-[17px] font-medium text-td-ink transition-colors group-hover:text-td-cyan">
                          {channel.value}
                        </p>
                        <p className="mt-1 text-[13.5px] text-td-ink/60">
                          {channel.hint}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-td-ink/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-td-cyan" />
                  </a>
                );
              })}

              <div className="mt-2 rounded-[22px] border border-td-ink/[0.1] bg-td-deep p-6">
                <h2 className="text-[17px] font-medium text-td-ink">
                  Not sure which service fits best?
                </h2>
                <p className="mt-2 text-[14px] leading-[1.65] text-td-ink/66">
                  You can browse all 10 service scopes first or share your business goal in simple words—we help recommend the right solution cleanly.
                </p>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-td-aqua hover:underline"
                >
                  Explore All 10 Core Services &rarr;
                </Link>
              </div>
            </div>

            {/* Interactive Brief Builder */}
            <Suspense
              fallback={
                <div className="h-[520px] rounded-[26px] border border-td-ink/12 bg-td-panel p-8 text-td-ink/60">
                  Loading consultation form...
                </div>
              }
            >
              <ContactConsultationForm />
            </Suspense>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
