"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Layers,
} from "lucide-react";
import { HeroCanvas } from "@/components/HeroCanvas";
import {
  ClosingConsultBanner,
  EASE_OUT_EXPO,
  SplitHeading,
  TiltGlassCard,
} from "@/components/KineticPrimitives";
import { ServiceLogoMark } from "@/components/ServiceLogos";
import type { ServiceLogoId } from "@/lib/services";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

type BlueprintCategory =
  | "All"
  | "Web & Commerce"
  | "CRM, ERP & Apps"
  | "Brand, SEO & Ads";

interface ProjectBlueprint {
  id: string;
  number: string;
  category: Exclude<BlueprintCategory, "All">;
  logoId: ServiceLogoId;
  title: string;
  summary: string;
  scopeTags: readonly string[];
  deliverables: readonly string[];
  serviceHref: string;
}

const BLUEPRINT_CATEGORIES: readonly BlueprintCategory[] = [
  "All",
  "Web & Commerce",
  "CRM, ERP & Apps",
  "Brand, SEO & Ads",
];

const PROJECT_BLUEPRINTS: readonly ProjectBlueprint[] = [
  {
    id: "custom-web-app",
    number: "01",
    category: "Web & Commerce",
    logoId: "websites",
    title: "Custom Corporate & Service Web Architecture",
    summary:
      "Bespoke Next.js & responsive web build engineered for clear positioning, fast global loading and high-intent inquiry capture.",
    scopeTags: ["Custom Code", "Responsive UI", "SEO Schema"],
    deliverables: [
      "Tailored multi-page UI architecture & clean navigation",
      "WhatsApp, email & structured lead inquiry capture",
      "Mobile optimization, clean URLs & on-page SEO readiness",
    ],
    serviceHref: "/services/custom-website-development",
  },
  {
    id: "shopify-storefront",
    number: "02",
    category: "Web & Commerce",
    logoId: "shopify",
    title: "Shopify D2C Storefront & Checkout Setup",
    summary:
      "Conversion-oriented online store build with structured product collections, fast mobile filters and localized payment setup.",
    scopeTags: ["Shopify Themes", "Razorpay & UPI", "Conversion Ready"],
    deliverables: [
      "Custom storefront sections & collection merchandising",
      "Shipping zones, UPI/Razorpay & international payments",
      "Product structured data & Meta Pixel / GA4 event tracking",
    ],
    serviceHref: "/services/shopify-development",
  },
  {
    id: "wordpress-cms",
    number: "03",
    category: "Web & Commerce",
    logoId: "wordpress",
    title: "WordPress Corporate Portal & Landing System",
    summary:
      "Cleanly structured WordPress platform enabling marketing teams to update service pages and blog articles smoothly in-house.",
    scopeTags: ["WordPress CMS", "Landing Pages", "Easy Editing"],
    deliverables: [
      "Modular page blocks with brand typography & colors",
      "Role-controlled admin access for effortless updates",
      "Clean caching, security hardening & speed optimization",
    ],
    serviceHref: "/services/wordpress-development",
  },
  {
    id: "crm-lead-pipeline",
    number: "04",
    category: "CRM, ERP & Apps",
    logoId: "crm",
    title: "Custom CRM Lead Pipeline & Follow-Up Hub",
    summary:
      "Tailored customer & lead management application routing inbound website and ad inquiries into organized sales stages.",
    scopeTags: ["CRM Software", "Lead Tracking", "Follow-Up Flows"],
    deliverables: [
      "Stage-by-stage lead board with notes & reminders",
      "Automated routing from contact forms & paid ads",
      "Role-based visibility for sales executives & managers",
    ],
    serviceHref: "/services/crm-development",
  },
  {
    id: "erp-operations-desk",
    number: "05",
    category: "CRM, ERP & Apps",
    logoId: "erp",
    title: "Integrated ERP Inventory & Workflow Console",
    summary:
      "Unified internal system connecting stock control, vendor orders, dispatch tracking and billing without disconnected spreadsheets.",
    scopeTags: ["Custom ERP", "Inventory Sync", "Automation"],
    deliverables: [
      "Real-time inventory ledgers & low-stock alerts",
      "Approval workflows across purchase & dispatch teams",
      "Structured company database with organized backups",
    ],
    serviceHref: "/services/erp-development",
  },
  {
    id: "business-mobile-app",
    number: "06",
    category: "CRM, ERP & Apps",
    logoId: "mobile",
    title: "Cross-Platform Mobile & Field Application",
    summary:
      "Scalable Android/iOS business companion connecting customers, field staff and internal managers in real time.",
    scopeTags: ["Mobile Apps", "API Connected", "Role Access"],
    deliverables: [
      "Intuitive mobile screens tailored for fast daily tasks",
      "Push updates, HTTPS API sync & user authentication",
      "Store deployment readiness & post-launch upgrades",
    ],
    serviceHref: "/services/application-development",
  },
  {
    id: "seo-paid-funnel",
    number: "07",
    category: "Brand, SEO & Ads",
    logoId: "marketing",
    title: "Search Visibility, Google Ads & Meta Ads Funnel",
    summary:
      "Coordinated technical SEO improvements combined with targeted search and social acquisition campaigns focused on qualified leads.",
    scopeTags: ["SEO Services", "Google Ads", "Meta Ads"],
    deliverables: [
      "On-page, off-page & technical search engine optimization",
      "High-intent Google Search & targeted Meta lead campaigns",
      "Landing page alignment & transparent conversion reporting",
    ],
    serviceHref: "/services/digital-marketing",
  },
  {
    id: "brand-print-motion",
    number: "08",
    category: "Brand, SEO & Ads",
    logoId: "motion",
    title: "Complete Brand Identity, Print & 2D Explainer Pack",
    summary:
      "Consistent brand presence combining custom logo design, brochures, pamphlets, flyers, social creatives and 2D animated videos.",
    scopeTags: ["Brand Identity", "Print Collateral", "2D Animation"],
    deliverables: [
      "Primary logo marks, typography & visual color kit",
      "Print-ready brochures, pamphlets, flyers & social templates",
      "Custom 2D animated explainer & promotional marketing video",
    ],
    serviceHref: "/services/animated-videos-motion-graphics",
  },
];

export function ProjectsPageShowcase() {
  const reducedMotion = useReducedMotionPreference();
  const progressRef = useRef<number>(0.42);
  const heroWrapRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<BlueprintCategory>("All");

  useEffect(() => {
    const heroEl = heroWrapRef.current;
    if (!heroEl || reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroEl,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = Math.min(1, 0.35 + self.progress * 0.65);
        },
      });
    }, heroEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  const visibleBlueprints =
    selectedCategory === "All"
      ? PROJECT_BLUEPRINTS
      : PROJECT_BLUEPRINTS.filter((b) => b.category === selectedCategory);

  return (
    <div className="relative overflow-x-clip bg-td-bg text-td-ink">
      {/* 1. WebGL Aurora Hero */}
      <section
        ref={heroWrapRef}
        aria-labelledby="projects-hero-heading"
        className="relative overflow-hidden bg-td-bg pt-32 pb-20 sm:pt-40 sm:pb-28"
      >
        <HeroCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-td-bg via-td-bg/85 to-transparent"
        />

        <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-8 flex justify-center">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-td-ink/60">
              <li className="inline-flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-td-cyan">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="size-3.5 text-td-ink/38" aria-hidden="true" />
                <span className="text-td-ink/88">Projects</span>
              </li>
            </ol>
          </nav>

          <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
            <span className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-td-ink/14 bg-td-bg/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan backdrop-blur-md sm:text-[12px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua" aria-hidden="true" />
              <span>ARCHITECTURE &amp; PROJECT BLUEPRINTS</span>
            </span>

            <SplitHeading
              id="projects-hero-heading"
              as="h1"
              reducedMotion={reducedMotion}
              className="text-balance text-[36px] font-normal leading-[1.06] tracking-[-0.038em] text-td-ink sm:text-[54px] lg:text-[62px]"
            >
              What we design, build and launch for growing companies
            </SplitHeading>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.72,
                delay: reducedMotion ? 0 : 0.2,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-6 max-w-[700px] text-[16px] leading-[1.7] text-td-ink/78 sm:text-[18.5px]"
            >
              Explore real implementation blueprints across custom websites, Shopify &amp; WordPress storefronts, CRM &amp; ERP software, mobile apps, SEO, paid campaigns, branding and 2D animated videos.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : 0.25,
                ease: EASE_OUT_EXPO,
              }}
              className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
            >
              <Link
                href="/contact"
                className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-td-ink px-7 text-[15px] font-medium text-td-btn-ink shadow-[0_14px_34px_rgba(3,7,18,0.28)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(var(--td-cyan-rgb),0.28)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-td-cyan via-td-aqua to-td-cyan opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                />
                <span className="relative z-10 flex items-center gap-2 transition-colors group-hover:text-td-btn-ink">
                  <span>Start a Project</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>

              <Link
                href="/services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-td-ink/14 bg-td-panel/85 px-7 text-[14.5px] font-medium text-td-ink/86 backdrop-blur-md transition-colors duration-200 hover:border-td-cyan/45 hover:text-td-cyan"
              >
                Explore All 10 Services
              </Link>
            </motion.div>

            <motion.a
              href="#blueprint-gallery"
              animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="mt-10 inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-ink/52 transition-colors hover:text-td-cyan"
            >
              <span>Browse Solution Blueprints</span>
              <ArrowDown className="size-3.5 text-td-cyan" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* 2. Interactive Filterable Solution Blueprints Grid */}
      <section
        id="blueprint-gallery"
        aria-label="Project blueprints by discipline"
        className="relative border-t border-td-ink/[0.08] bg-td-bg py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                <Layers className="size-3.5 text-td-aqua" />
                <span>Capability Showcases</span>
              </span>
              <SplitHeading
                reducedMotion={reducedMotion}
                className="mt-3 max-w-[19ch] text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[44px]"
              >
                Modular project builds ready to adapt for your business
              </SplitHeading>
            </div>

            <div
              role="tablist"
              aria-label="Filter project blueprints"
              className="flex flex-wrap items-center gap-2 rounded-[22px] border border-td-ink/[0.08] bg-td-panel/75 p-2 backdrop-blur-md"
            >
              {BLUEPRINT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                      active
                        ? "text-td-btn-ink"
                        : "text-td-ink/68 hover:text-td-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="blueprintFilterPill"
                        transition={{
                          duration: reducedMotion ? 0 : 0.28,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="absolute inset-0 rounded-full bg-td-ink shadow-[0_8px_22px_rgba(3,7,18,0.2)]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {visibleBlueprints.map((bp, idx) => (
              <TiltGlassCard
                key={bp.id}
                layout
                delay={(idx % 2) * 0.06}
                reducedMotion={reducedMotion}
                className="group justify-between sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-td-cyan/28 bg-td-bg p-2.5">
                        <ServiceLogoMark id={bp.logoId} className="size-full" />
                      </span>
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                          Blueprint {bp.number} &middot; {bp.category}
                        </span>
                        <h2 className="mt-0.5 text-[20px] font-medium tracking-[-0.025em] text-td-ink sm:text-[22px]">
                          {bp.title}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[14.5px] leading-[1.68] text-td-ink/72">
                    {bp.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {bp.scopeTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-td-ink/10 bg-td-bg/85 px-2.5 py-0.5 text-[11px] font-medium text-td-ink/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-td-ink/[0.08] pt-4">
                    {bp.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-td-ink/84"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-td-aqua" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-td-ink/[0.08] pt-5">
                  <Link
                    href={bp.serviceHref}
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-td-cyan transition-colors hover:text-td-aqua"
                  >
                    <span>Explore Service Scope</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href={`/contact?service=${encodeURIComponent(bp.title)}`}
                    className="inline-flex items-center gap-1 rounded-full border border-td-ink/14 bg-td-bg px-3.5 py-1.5 text-[12.5px] font-medium text-td-ink/84 transition-colors hover:border-td-aqua/50 hover:text-td-aqua"
                  >
                    <span>Request Walkthrough</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </TiltGlassCard>
            ))}
          </div>
        </div>
      </section>

      <ClosingConsultBanner
        heading="Want a custom walkthrough tailored to your business?"
        subtitle="Share your requirements and our team will outline exact architecture, milestones and scope for your website, store, CRM, ERP, app or campaign."
      />
    </div>
  );
}
