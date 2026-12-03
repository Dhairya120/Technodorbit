import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { FOOTER_BRAND } from "@/lib/closing";

export function InnerCtaBanner({
  heading = "Ready to build something reliable for your business?",
  subtitle = "Share your goals with Techno Dorbit. Whether you are based in India or anywhere worldwide, our team will walk you through clear next steps.",
  serviceParam,
}: {
  heading?: string;
  subtitle?: string;
  serviceParam?: string;
}) {
  const contactHref = serviceParam
    ? `/contact?service=${encodeURIComponent(serviceParam)}`
    : "/contact";

  return (
    <section
      aria-label="Start a project"
      className="relative overflow-hidden bg-[#070B13] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[28px] border border-[#00D9FF]/20 bg-gradient-to-b from-[#0E1728]/95 to-[#090F1C]/98 px-6 py-12 text-center shadow-[0_28px_80px_rgba(3,7,18,0.75)] sm:px-12 sm:py-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(0,217,255,0.12)_0%,transparent_70%)]"
          />

          <div className="relative z-10 mx-auto max-w-[740px]">
            <h2 className="text-balance text-[28px] font-normal leading-[1.12] tracking-[-0.03em] text-[#F4F8FF] sm:text-[38px] lg:text-[42px]">
              {heading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#F4F8FF]/68 sm:text-[16.5px]">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={contactHref}
                className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F4F8FF] px-6 text-[15px] font-medium text-[#070B13] shadow-[0_14px_34px_rgba(3,7,18,0.45)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(0,217,255,0.28)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-[#00D9FF] via-[#00E6B8] to-[#00D9FF] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                />
                <span className="relative z-10 flex items-center gap-2">
                  <span>Start a Project</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>

              <a
                href={FOOTER_BRAND.emailHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#F4F8FF]/14 bg-[#0B1220] px-5 text-[14.5px] font-medium text-[#F4F8FF] transition-colors duration-200 hover:border-[#00D9FF]/45 hover:text-[#00D9FF]"
              >
                <Mail className="size-4 text-[#00D9FF]" aria-hidden="true" />
                <span>{FOOTER_BRAND.email}</span>
              </a>

              <a
                href={FOOTER_BRAND.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#F4F8FF]/14 bg-[#0B1220] px-5 text-[14.5px] font-medium text-[#00E6B8] transition-colors duration-200 hover:border-[#00E6B8]/45"
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>{FOOTER_BRAND.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
