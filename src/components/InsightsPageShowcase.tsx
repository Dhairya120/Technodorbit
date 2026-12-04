"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Search,
} from "lucide-react";
import { HeroCanvas } from "@/components/HeroCanvas";
import {
  ClosingConsultBanner,
  EASE_OUT_EXPO,
  SplitHeading,
  TiltGlassCard,
} from "@/components/KineticPrimitives";
import { FAQ_ITEMS } from "@/lib/faq";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

interface InsightGuide {
  id: string;
  category: string;
  title: string;
  summary: string;
  takeaways: readonly string[];
  serviceHref: string;
  serviceLabel: string;
}

const INSIGHT_GUIDES: readonly InsightGuide[] = [
  {
    id: "custom-vs-wp-vs-shopify",
    category: "Web & eCommerce Guide",
    title: "Custom Website vs WordPress vs Shopify: Which should your business pick?",
    summary:
      "Choosing between custom-coded Next.js websites, corporate WordPress CMS builds or Shopify stores depends cleanly on content workflow, product catalog size and custom functionality needs.",
    takeaways: [
      "Pick Shopify for dedicated physical/D2C eCommerce catalogs and streamlined checkout",
      "Pick WordPress when internal marketing teams publish blogs and landing pages regularly",
      "Pick custom code for interactive portals, speed sensitivity or custom web application flows",
    ],
    serviceHref: "/services",
    serviceLabel: "Compare Web & Store Services",
  },
  {
    id: "crm-erp-automation",
    category: "Software & Automation",
    title: "Signs your growing team is ready for tailored CRM or ERP workflows",
    summary:
      "When inquiries slip through spreadsheets or billing and inventory counts diverge across departments, bespoke CRM and ERP modules restore clear daily accountability.",
    takeaways: [
      "Route website, WhatsApp and ad inquiries automatically into one clean lead pipeline",
      "Manage stock levels, order statuses and internal team approvals with role permissions",
      "Eliminate recurring manual copy-paste between disconnected sheets and files",
    ],
    serviceHref: "/services/crm-development",
    serviceLabel: "Explore CRM & ERP Capabilities",
  },
  {
    id: "seo-plus-ads",
    category: "Search & Paid Growth",
    title: "Combining technical SEO with Google Ads & Meta Ads without wasted budget",
    summary:
      "Search optimization builds compounding organic visibility while well-structured paid campaigns capture active buyer demand right away—provided landing pages match visitor intent.",
    takeaways: [
      "Fix page speed, mobile layout, clean URLs and headings before scaling ad traffic",
      "Separate high-intent Google Search terms from awareness Meta creative campaigns",
      "Pair clear tracking links with fast mobile contact or WhatsApp inquiry pathways",
    ],
    serviceHref: "/services/seo-services",
    serviceLabel: "Explore SEO & Marketing",
  },
  {
    id: "branding-print-motion",
    category: "Branding & Motion",
    title: "Why cohesive logos, brochures & 2D explainer videos boost conversion rates",
    summary:
      "Consistent typography, clean print flyers/pamphlets and short 2D animated videos clarify complex offers in seconds across websites, presentations and social feeds.",
    takeaways: [
      "Present one unified visual language across digital pages and printed sales brochures",
      "Use 60-second 2D animated explainers to simplify software or service explanations",
      "Retain 100% of editable design sources and final video files under your brand",
    ],
    serviceHref: "/services/graphic-design-branding",
    serviceLabel: "Explore Branding & Video",
  },
];

export function InsightsPageShowcase() {
  const reducedMotion = useReducedMotionPreference();
  const progressRef = useRef<number>(0.42);
  const heroWrapRef = useRef<HTMLElement | null>(null);

  const [activeGuideId, setActiveGuideId] = useState<string>(INSIGHT_GUIDES[0].id);
  const [faqQuery, setFaqQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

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

  const normalizedQuery = faqQuery.trim().toLowerCase();
  const filteredFaqs = normalizedQuery
    ? FAQ_ITEMS.filter(
        (item) =>
          item.question.toLowerCase().includes(normalizedQuery) ||
          item.answer.toLowerCase().includes(normalizedQuery) ||
          item.sourceLabel.toLowerCase().includes(normalizedQuery)
      )
    : FAQ_ITEMS;

  return (
    <div className="relative overflow-x-clip bg-td-bg text-td-ink">
      {/* 1. WebGL Aurora Hero */}
      <section
        ref={heroWrapRef}
        aria-labelledby="insights-hero-heading"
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
                <span className="text-td-ink/88">Insights</span>
              </li>
            </ol>
          </nav>

          <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
            <span className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-td-ink/14 bg-td-bg/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-td-cyan backdrop-blur-md sm:text-[12px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua" aria-hidden="true" />
              <span>INSIGHTS, GUIDES &amp; FAQ</span>
            </span>

            <SplitHeading
              id="insights-hero-heading"
              as="h1"
              reducedMotion={reducedMotion}
              className="text-balance text-[36px] font-normal leading-[1.06] tracking-[-0.038em] text-td-ink sm:text-[54px] lg:text-[62px]"
            >
              Practical guides for clear digital decisions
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
              Plain-English perspectives from the Techno Dorbit team on picking the right website platform, planning CRM &amp; ERP systems, improving search visibility and preparing brand assets.
            </motion.p>

            <motion.a
              href="#practical-guides"
              animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="mt-10 inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-ink/52 transition-colors hover:text-td-cyan"
            >
              <span>Read Guides &amp; Answers</span>
              <ArrowDown className="size-3.5 text-td-cyan" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* 2. Practical Buyer & Decision Guides (3D Tilt Expandable Grid) */}
      <section
        id="practical-guides"
        aria-labelledby="guides-heading"
        className="relative border-t border-td-ink/[0.08] bg-td-bg py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
                <BookOpen className="size-3.5 text-td-aqua" />
                <span>Playbooks &amp; Thinking</span>
              </span>
              <SplitHeading
                id="guides-heading"
                reducedMotion={reducedMotion}
                className="mt-3 max-w-[19ch] text-[32px] font-normal leading-[1.08] tracking-[-0.035em] text-td-ink sm:text-[44px]"
              >
                Actionable notes across web, software and marketing
              </SplitHeading>
            </div>
            <p className="max-w-[460px] text-[16px] leading-[1.65] text-td-ink/68">
              Click any guide below to expand its key checklists before scoping your next website, store, software build or campaign.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {INSIGHT_GUIDES.map((guide, idx) => {
              const selected = activeGuideId === guide.id;
              return (
                <TiltGlassCard
                  key={guide.id}
                  delay={(idx % 2) * 0.06}
                  reducedMotion={reducedMotion}
                  className={`justify-between transition-colors ${
                    selected ? "!border-td-cyan/45" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-td-cyan/28 bg-td-cyan/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-td-cyan">
                        {guide.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveGuideId(guide.id)}
                        aria-expanded={selected}
                        className="cursor-pointer text-[12px] font-medium text-td-aqua hover:underline"
                      >
                        {selected ? "Expanded" : "Key Takeaways"}
                      </button>
                    </div>

                    <h2 className="mt-5 text-[21px] font-medium leading-[1.28] tracking-[-0.02em] text-td-ink sm:text-[23px]">
                      {guide.title}
                    </h2>
                    <p className="mt-3 text-[14.5px] leading-[1.65] text-td-ink/70">
                      {guide.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-td-ink/[0.08] pt-4 text-[13.5px] text-td-ink/84">
                      {guide.takeaways.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-td-aqua" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-td-ink/[0.08] pt-4">
                    <Link
                      href={guide.serviceHref}
                      className="inline-flex items-center gap-2 text-[14px] font-medium text-td-cyan hover:text-td-aqua"
                    >
                      <span>{guide.serviceLabel}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </TiltGlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Searchable Frequently Asked Questions Knowledge Base */}
      <section
        id="faq-explorer"
        aria-labelledby="faq-explorer-heading"
        className="relative border-t border-td-ink/[0.08] bg-td-deep py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1000px] px-5 sm:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-td-cyan">
              <HelpCircle className="size-3.5 text-td-aqua" />
              <span>Knowledge Base</span>
            </span>
            <SplitHeading
              id="faq-explorer-heading"
              reducedMotion={reducedMotion}
              className="mx-auto mt-3 max-w-[18ch] text-[30px] font-normal leading-[1.1] tracking-[-0.03em] text-td-ink sm:text-[42px]"
            >
              Common questions answered clearly
            </SplitHeading>

            {/* Search Filter Input */}
            <div className="relative mx-auto mt-8 max-w-[520px]">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-td-ink/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={faqQuery}
                onChange={(e) => setFaqQuery(e.target.value)}
                placeholder="Search topics (e.g. ownership, WhatsApp, SEO, CRM)..."
                aria-label="Search frequently asked questions"
                className="h-12 w-full rounded-full border border-td-ink/14 bg-td-panel pl-11 pr-5 text-[14px] text-td-ink placeholder:text-td-ink/42 focus:border-td-cyan/60 focus:outline-none focus:ring-2 focus:ring-td-cyan/25"
              />
            </div>
          </div>

          <div className="mt-10 space-y-3">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const open = openFaqId === faq.id || Boolean(normalizedQuery);
                return (
                  <div
                    key={faq.id}
                    className={`overflow-hidden rounded-[20px] border transition-colors ${
                      open
                        ? "border-td-cyan/40 bg-td-panel shadow-[var(--td-card-shadow)]"
                        : "border-td-ink/[0.09] bg-td-panel/70 hover:border-td-cyan/28"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === faq.id ? "" : faq.id))
                      }
                      aria-expanded={open}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-td-cyan sm:px-6"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-td-cyan">
                          {faq.sourceLabel}
                        </span>
                        <h3 className="mt-1 text-[17px] font-medium text-td-ink sm:text-[18.5px]">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`size-5 shrink-0 text-td-cyan transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.25,
                            ease: EASE_OUT_EXPO,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-td-ink/[0.07] px-5 pt-4 pb-5 text-[15px] leading-[1.68] text-td-ink/74 sm:px-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            ) : (
              <div className="rounded-[20px] border border-td-ink/12 bg-td-panel p-8 text-center">
                <p className="text-[15px] text-td-ink/75">
                  No FAQ topic matched &ldquo;{faqQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setFaqQuery("")}
                  className="mt-3 cursor-pointer text-[13.5px] font-medium text-td-cyan hover:underline"
                >
                  Clear search filter
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <ClosingConsultBanner
        heading="Have a specific question about your project?"
        subtitle="Write to technodorbit@gmail.com or reach out via our contact form and we will reply with clear guidance."
      />
    </div>
  );
}
