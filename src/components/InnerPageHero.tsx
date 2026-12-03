import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function InnerPageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  aside,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#070B13] pt-28 pb-16 sm:pt-36 sm:pb-20">
      {/* Signature ambient aurora glow behind inner hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_70%_70%_at_50%_0%,rgba(0,217,255,0.16)_0%,rgba(23,107,255,0.10)_42%,rgba(7,11,19,0)_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/22 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#F4F8FF]/55">
              {breadcrumbs.map((crumb, idx) => (
                <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight className="size-3.5 text-[#F4F8FF]/35" aria-hidden="true" />
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors duration-200 hover:text-[#00D9FF]"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#F4F8FF]/85">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div
          className={
            aside
              ? "grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-14"
              : "max-w-[880px]"
          }
        >
          <div>
            <span className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#F4F8FF]/14 bg-[#0B1220]/85 px-3.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#00D9FF] sm:text-[11.5px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E6B8]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </span>

            <h1 className="text-balance text-[34px] font-normal leading-[1.08] tracking-[-0.035em] text-[#F4F8FF] sm:text-[46px] lg:text-[54px]">
              {title}
            </h1>

            <p className="mt-5 max-w-[680px] text-[15.5px] leading-[1.68] text-[#F4F8FF]/74 sm:text-[17px]">
              {description}
            </p>

            {actions && (
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {actions}
              </div>
            )}
          </div>

          {aside && <div className="min-w-0">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
