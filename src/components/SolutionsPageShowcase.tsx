"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Globe2,
  Rocket,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { HeroCanvas } from "@/components/HeroCanvas";
import {
  ClosingConsultBanner,
  EASE_OUT_EXPO,
  SplitHeading,
  TiltGlassCard,
} from "@/components/KineticPrimitives";
import { ServiceLogoMark } from "@/components/ServiceLogos";
import { SERVICE_DETAIL_PAGES } from "@/lib/innerPages";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

interface SolutionTrack {
  id: string;
  label: string;
  tagline: string;
  headline: string;
  description: string;
  icon: "rocket" | "shop" | "growth" | "enterprise";
  integrations: readonly string[];
  serviceSlugs: readonly string[];
}

const SOLUTION_TRACKS: readonly SolutionTrack[] = [
  {
    id: "startups",
    label: "Startups & Founders",
    tagline: "Launch with credibility",
    headline: "Move cleanly from product concept to digital presence",
    description:
      "Establish strong visual identity, launch a custom-coded website or web application, and create clear 2D explainer motion that introduces what your business offers right away.",
    icon: "rocket",
    integrations: [
      "Responsive Mobile-First Architecture",
      "Clean Logo & Brand Guidelines",
      "SEO Foundations & Search Indexing",
    ],
    serviceSlugs: [
      "custom-website-development",
      "graphic-design-branding",
      "animated-videos-motion-graphics",
      "application-development",
    ],
  },
  {
    id: "retail",
    label: "Retail & eCommerce",
    tagline: "Sell online smoothly",
    headline: "Turn online storefront visitors into recurring customers",
    description:
      "Combine fast Shopify or WordPress commerce builds with visual merchandising collateral, technical SEO, and Google & Meta Ads focused on measurable orders.",
    icon: "shop",
    integrations: [
      "Razorpay, UPI & International Gateways",
      "Catalog Filtering & Checkout Optimization",
      "Meta Pixel & Google Ads Conversion Tracking",
    ],
    serviceSlugs: [
      "shopify-development",
      "seo-services",
      "digital-marketing",
      "graphic-design-branding",
    ],
  },
  {
    id: "smb",
    label: "Small & Medium Businesses",
    tagline: "Automate daily work",
    headline: "Replace manual spreadsheets with structured CRM & ERP software",
    description:
      "Connect lead follow-ups, client portals, inventory records and invoicing in one tailored system while upgrading your website and local or pan-India digital visibility.",
    icon: "growth",
    integrations: [
      "WhatsApp & Email Notification Workflows",
      "Role-Based Team Access Controls",
      "WordPress & Lead Form Synchronization",
    ],
    serviceSlugs: [
      "crm-development",
      "erp-development",
      "wordpress-development",
      "seo-services",
    ],
  },
  {
    id: "enterprise",
    label: "Established Enterprises",
    tagline: "Scale reliably across markets",
    headline: "Unify legacy tools, custom apps and international marketing",
    description:
      "Bring custom web software, integrated multi-team ERP pipelines, cross-platform business apps and cohesive marketing campaigns under one accountable technical partner.",
    icon: "enterprise",
    integrations: [
      "Structured Databases & Scheduled Backups",
      "Third-Party Accounting & API Connectors",
      "India & Global Search + Campaign Strategy",
    ],
    serviceSlugs: [
      "erp-development",
      "custom-website-development",
      "application-development",
      "digital-marketing",
    ],
  },
];

const CORE_STACKS = [
  {
    number: "01",
    title: "Digital Storefronts & Web",
    summary:
      "Custom websites, corporate WordPress architectures and conversion-focused Shopify stores tailored for Indian and global audiences.",
    items: [
      "Custom-coded web apps",
      "WordPress CMS platforms",
      "Shopify theme & store setup",
    ],
    icon: "web",
  },
  {
    number: "02",
    title: "Internal CRM & ERP Systems",
    summary:
      "Streamline lead follow-ups, billing, inventory records and team collaboration inside bespoke business applications.",
    items: [
      "Custom CRM sales pipelines",
      "ERP workflow & inventory automation",
      "Scalable mobile & business apps",
    ],
    icon: "ops",
  },
  {
    number: "03",
    title: "Search & Paid Acquisition",
    summary:
      "Connect on-page, off-page and technical SEO directly with Google Ads, Meta Ads and structured social campaigns.",
    items: [
      "Technical & on-page SEO",
      "Google & Meta Ads strategy",
      "Consistent social media growth",
    ],
    icon: "growth",
  },
  {
    number: "04",
    title: "Identity, Print & 2D Video",
    summary:
      "Build cohesive recognition through custom logos, brochures, pamphlets, flyers, social creatives and animated explainer videos.",
    items: [
      "Logo & full brand identity",
      "Brochures, flyers & pamphlets",
      "2D animated promotional videos",
    ],
    icon: "creative",
  },
] as const;

function TrackIcon({ icon }: { icon: SolutionTrack["icon"] }) {
  const cls = "size-4.5";
  if (icon === "rocket") return <Rocket className={cls} strokeWidth={1.7} />;
  if (icon === "shop") return <ShoppingBag className={cls} strokeWidth={1.7} />;
  if (icon === "growth") return <TrendingUp className={cls} strokeWidth={1.7} />;
  return <Building2 className={cls} strokeWidth={1.7} />;
}

export function SolutionsPageShowcase() {
  const reducedMotion = useReducedMotionPreference();
  const progressRef = useRef<number>(0.42);
  const heroWrapRef = useRef<HTMLElement | null>(null);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);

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

  const activeTrack =
    SOLUTION_TRACKS[activeTrackIndex] ?? SOLUTION_TRACKS[0];
  const recommendedServices = SERVICE_DETAIL_PAGES.filter((s) =>
    activeTrack.serviceSlugs.includes(s.slug)
  );

  return (
    <div className="relative overflow-x-clip bg-td-bg text-td-ink">
      {/* 1. Centered WebGL Aurora Hero */}
      <section
        ref={heroWrapRef}
        aria-labelledby="solutions-hero-heading"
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
                <span className="text-td-ink/88">Solutions</span>
              </li>
            </ol>
          </nav>

          <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
            <span className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-td-ink/14 bg-td-bg/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan backdrop-blur-md sm:text-[12px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua" aria-hidden="true" />
              <span>SOLUTIONS BY BUSINESS NEED</span>
            </span>

            <SplitHeading
              id="solutions-hero-heading"
              as="h1"
              reducedMotion={reducedMotion}
              className="text-balance text-[36px] font-normal leading-[1.06] tracking-[-0.038em] text-td-ink sm:text-[54px] lg:text-[62px]"
            >
              Digital solutions matched to how your business grows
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
              Whether you are launching an online store, replacing manual spreadsheets with custom CRM and ERP tools, or scaling leads with SEO and ads—combine the exact capabilities you need under one accountable team.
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
                View All Services
              </Link>
            </motion.div>

            <motion.a
              href="#solution-tracks"
              animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="mt-10 inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-ink/52 transition-colors hover:text-td-cyan"
            >
              <span>Explore Tailored Solution Tracks</span>
              <ArrowDown className="size-3.5 text-td-cyan" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* 2. Interactive Business Stage Track Switcher */}
      <section
        id="solution-tracks"
        aria-labelledby="tracks-heading"
        className="relative border-y border-td-ink/[0.08] bg-td-deep py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
          style={{
            background:
              "radial-gradient(ellipse 68% 50% at 30% 18%, rgba(var(--td-cyan-rgb), 0.09), rgba(var(--td-orbit-rgb), 0.05) 55%, transparent 80%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-td-aqua" aria-hidden="true" />
                <span>Business Tracks</span>
              </span>
              <SplitHeading
                id="tracks-heading"
                reducedMotion={reducedMotion}
                className="mt-3 max-w-[18ch] text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[44px] lg:text-[50px]"
              >
                Choose the setup tailored to your company stage
              </SplitHeading>
            </div>
            <p className="max-w-[460px] text-[16px] leading-[1.65] text-td-ink/68">
              Select a business stage below to preview recommended Techno Dorbit services and connected workflow capabilities.
            </p>
          </div>

          {/* Segmented Track Selector */}
          <div
            role="tablist"
            aria-label="Business stage solution tracks"
            className="mt-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SOLUTION_TRACKS.map((track, idx) => {
              const active = idx === activeTrackIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTrackIndex(idx)}
                  className={`relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan ${
                    active
                      ? "border-td-cyan/50 text-td-ink shadow-[0_14px_34px_rgba(var(--td-cyan-rgb),0.14)]"
                      : "border-td-ink/[0.09] bg-td-panel/70 text-td-ink/72 hover:border-td-cyan/30 hover:text-td-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="solutionTrackHighlight"
                      transition={{
                        duration: reducedMotion ? 0 : 0.3,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="pointer-events-none absolute inset-0 bg-td-panel"
                    />
                  )}
                  <span
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      active
                        ? "border-td-cyan/45 bg-td-cyan/15 text-td-cyan"
                        : "border-td-ink/12 bg-td-bg/80 text-td-aqua/80"
                    }`}
                  >
                    <TrackIcon icon={track.icon} />
                  </span>
                  <span className="relative z-10 min-w-0">
                    <span className="block truncate text-[14.5px] font-medium text-td-ink">
                      {track.label}
                    </span>
                    <span className="block truncate text-[12px] text-td-ink/55">
                      {track.tagline}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Solution Track Showcase Panel */}
          <div className="mt-6 overflow-hidden rounded-[26px] border border-td-cyan/24 bg-td-panel p-6 shadow-[var(--td-card-shadow)] sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack.id}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reducedMotion ? 0 : 0.25, ease: EASE_OUT_EXPO }}
                className="grid gap-8 lg:grid-cols-[minmax(0,5.2fr)_minmax(0,6.8fr)] lg:items-start lg:gap-12"
              >
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-2 rounded-full border border-td-cyan/28 bg-td-cyan/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-td-cyan">
                    <Sparkles className="size-3.5" />
                    <span>{activeTrack.label}</span>
                  </span>
                  <h3 className="mt-4 text-[24px] font-medium leading-[1.2] tracking-[-0.025em] text-td-ink sm:text-[28px]">
                    {activeTrack.headline}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-td-ink/72">
                    {activeTrack.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-td-ink/[0.08] pt-5">
                    {activeTrack.integrations.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[13.5px] text-td-ink/84"
                      >
                        <CheckCircle2 className="size-4 shrink-0 text-td-aqua" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?service=${encodeURIComponent(activeTrack.label)}`}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-td-ink px-6 text-[14px] font-medium text-td-btn-ink transition-colors hover:bg-td-cyan"
                    >
                      <span>Discuss This Solution</span>
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>

                {/* Recommended Core Services Grid */}
                <div className="min-w-0">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-td-ink/52">
                    Core Capabilities For {activeTrack.label}
                  </span>
                  <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {recommendedServices.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        className="group flex flex-col justify-between rounded-2xl border border-td-ink/[0.09] bg-td-bg/85 p-4 transition-all duration-200 hover:border-td-cyan/45 hover:bg-td-navy-alt"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-td-ink/12 bg-td-panel p-1.5">
                              <ServiceLogoMark id={svc.logoId} className="size-full" />
                            </span>
                            <ChevronRight className="size-4 text-td-ink/38 transition-transform group-hover:translate-x-0.5 group-hover:text-td-cyan" />
                          </div>
                          <h4 className="mt-3.5 text-[15.5px] font-medium text-td-ink">
                            {svc.name}
                          </h4>
                          <p className="mt-1 text-[12.5px] leading-[1.55] text-td-ink/64">
                            {svc.outcomeFocus}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. Four Foundational Solution Stacks (3D Tilt Cards) */}
      <section className="relative bg-td-bg py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                <Globe2 className="size-3.5 text-td-aqua" />
                <span>Modular Architecture</span>
              </span>
              <SplitHeading
                reducedMotion={reducedMotion}
                className="mt-3 max-w-[19ch] text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[44px]"
              >
                Four pillars covering technology, branding and growth
              </SplitHeading>
            </div>
            <p className="max-w-[460px] text-[16px] leading-[1.65] text-td-ink/68">
              Start with a single urgent pillar or deploy them together as one unified digital roadmap.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_STACKS.map((stack, idx) => (
              <TiltGlassCard
                key={stack.number}
                delay={idx * 0.06}
                reducedMotion={reducedMotion}
                className="justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-td-cyan/28 bg-td-cyan/10 text-td-cyan">
                      <Cpu className="size-4.5" strokeWidth={1.6} />
                    </span>
                    <span className="text-[12px] font-medium tabular-nums text-td-ink/38">
                      {stack.number}
                    </span>
                  </div>
                  <h3 className="mt-7 text-[19px] font-medium tracking-[-0.02em] text-td-ink">
                    {stack.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.62] text-td-ink/68">
                    {stack.summary}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-td-ink/[0.08] pt-4 text-[13px] text-td-ink/82">
                  {stack.items.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </TiltGlassCard>
            ))}
          </div>
        </div>
      </section>

      <ClosingConsultBanner
        heading="Not sure which solution mix fits best?"
        subtitle="Share what your business is working toward in India or internationally, and our team will recommend a practical scope tailored to your timeline."
      />
    </div>
  );
}
