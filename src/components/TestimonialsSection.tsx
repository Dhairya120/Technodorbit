"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import {
  TESTIMONIAL_COLUMNS,
  TESTIMONIALS_COPY,
  type TestimonialColumnSpec,
  type TestimonialItem,
} from "@/lib/testimonials";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

function accentBadgeClass(accent: TestimonialItem["accent"]) {
  switch (accent) {
    case "cyan":
      return "border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#00D9FF]";
    case "aqua":
      return "border-[#00E6B8]/30 bg-[#00E6B8]/10 text-[#00E6B8]";
    case "blue":
      return "border-[#176BFF]/40 bg-[#176BFF]/14 text-[#78ADFF]";
  }
}

function avatarRingGradient(accent: TestimonialItem["accent"]) {
  switch (accent) {
    case "cyan":
      return "from-[#00D9FF]/35 to-[#176BFF]/35 text-[#00D9FF] ring-[#00D9FF]/35";
    case "aqua":
      return "from-[#00E6B8]/35 to-[#00D9FF]/30 text-[#00E6B8] ring-[#00E6B8]/35";
    case "blue":
      return "from-[#176BFF]/40 to-[#00D9FF]/30 text-[#F4F8FF] ring-[#176BFF]/40";
  }
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-6 shadow-[0_20px_48px_-24px_rgba(2,6,14,0.85)] transition-colors duration-300 hover:border-[#00D9FF]/35 sm:p-7">
      {/* Subtle cyan top rim highlight matching obsidian Bento deck */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/45 to-transparent"
      />

      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[-0.01em] ${accentBadgeClass(
              item.accent
            )}`}
          >
            {item.serviceTag}
          </span>
          <span
            aria-hidden="true"
            className="flex items-center gap-1 text-[#00E6B8]"
          >
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <span
                key={starIdx}
                className="h-1.5 w-1.5 rounded-full bg-current opacity-85"
              />
            ))}
          </span>
        </div>

        <blockquote className="mt-5 text-[15px] leading-[1.65] font-normal text-[#F4F8FF]/88 sm:text-[15.5px]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="mt-6 flex items-center gap-3 border-t border-[#F4F8FF]/[0.06] pt-4">
        <span
          aria-hidden="true"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[12px] font-semibold tracking-tight ring-1 ${avatarRingGradient(
            item.accent
          )}`}
        >
          {item.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[14px] font-medium text-[#F4F8FF]">
            {item.author}
          </p>
          <p className="truncate text-[12.5px] text-[#F4F8FF]/55">
            {item.role}, {item.company}
          </p>
        </div>
      </footer>
    </article>
  );
}

function VerticalMarqueeColumn({
  column,
  running,
  visibilityClass,
}: {
  column: TestimonialColumnSpec;
  running: boolean;
  visibilityClass?: string;
}) {
  const animName =
    column.direction === "up" ? "td-marquee-up" : "td-marquee-down";

  return (
    <div
      data-column-id={column.id}
      data-direction={column.direction}
      className={`group relative h-full overflow-hidden ${visibilityClass ?? ""}`}
    >
      <div
        data-track
        className="flex flex-col will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
        style={{
          animationName: animName,
          animationDuration: `${column.durationSec}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          ...(running ? {} : { animationPlayState: "paused" }),
        }}
      >
        {/* First set */}
        <div className="flex flex-col gap-5 pb-5">
          {column.items.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

        {/* Seamless duplicated set for jitter-free loop seam */}
        <div aria-hidden="true" className="flex flex-col gap-5 pb-5">
          {column.items.map((item) => (
            <TestimonialCard key={`${item.id}-dup`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);

  const reducedMotion = useReducedMotionPreference();
  const [inView, setInView] = useState(true);

  // Pause vertical marquees safely when scrolled outside viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // SplitType masked word/line entrance reveal + subtitle fade
  useEffect(() => {
    const h2El = headingRef.current;
    const pEl = copyRef.current;
    if (!h2El || reducedMotion) return;

    let split: SplitType | null = null;
    const ctx = gsap.context(() => {
      split = new SplitType(h2El, {
        types: "lines,words",
        tagName: "span",
      });

      if (split.lines) {
        for (const line of split.lines) {
          line.style.overflow = "hidden";
          line.style.display = "block";
        }
      }

      if (split.words) {
        gsap.from(split.words, {
          yPercent: 112,
          opacity: 0,
          duration: 0.8,
          stagger: 0.038,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: h2El,
            start: "top 84%",
            once: true,
          },
        });
      }

      if (pEl) {
        gsap.from(pEl, {
          y: 20,
          opacity: 0,
          duration: 0.75,
          delay: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: h2El,
            start: "top 84%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      split?.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="customers"
      ref={sectionRef}
      aria-labelledby="testimonials-title"
      className="relative scroll-mt-24 bg-[#070B13] pb-24 text-[#F4F8FF] sm:pb-36"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Two-Column Editorial Header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-16">
          <div>
            <h2
              id="testimonials-title"
              ref={headingRef}
              className="max-w-[16ch] text-[34px] font-normal leading-[1.06] tracking-[-0.04em] text-[#F4F8FF] sm:text-[44px] lg:text-[clamp(48px,4.2vw,60px)]"
            >
              {TESTIMONIALS_COPY.heading}
            </h2>
          </div>
          <div>
            <p
              ref={copyRef}
              className="max-w-[490px] text-[17px] leading-[1.62] text-[#F4F8FF]/62 lg:pb-1.5"
            >
              {TESTIMONIALS_COPY.description}
            </p>
          </div>
        </div>

        {/* 3-Column Alternating Up / Down / Up Vertical Marquee Stage */}
        {reducedMotion ? (
          <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {TESTIMONIAL_COLUMNS.flatMap((col) => col.items.slice(0, 2)).map(
              (item) => (
                <TestimonialCard key={item.id} item={item} />
              )
            )}
          </div>
        ) : (
          <div
            className="relative mt-12 h-[500px] overflow-hidden sm:mt-16 sm:h-[600px] lg:h-[660px]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, #000 13%, #000 87%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, #000 13%, #000 87%, transparent 100%)",
            }}
          >
            <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {/* Column 1: Scrolls UP (visible across mobile, tablet, desktop) */}
              <VerticalMarqueeColumn
                column={TESTIMONIAL_COLUMNS[0]}
                running={inView}
              />

              {/* Column 2: Scrolls DOWN (visible tablet & desktop md+) */}
              <VerticalMarqueeColumn
                column={TESTIMONIAL_COLUMNS[1]}
                running={inView}
                visibilityClass="hidden md:block"
              />

              {/* Column 3: Scrolls UP (visible desktop lg+) */}
              <VerticalMarqueeColumn
                column={TESTIMONIAL_COLUMNS[2]}
                running={inView}
                visibilityClass="hidden lg:block"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
