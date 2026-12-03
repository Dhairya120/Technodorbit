"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { HardDrive, KeyRound, ScrollText, ShieldCheck } from "lucide-react";
import {
  ASSURANCE_COPY,
  ASSURANCE_PILLARS,
  type AssuranceIconId,
  type AssurancePillar,
} from "@/lib/assurance";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

function PillarIcon({ id }: { id: AssuranceIconId }) {
  const iconClass = "size-5";
  switch (id) {
    case "ownership":
      return <HardDrive className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case "security":
      return <ShieldCheck className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case "access":
      return <KeyRound className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case "docs":
      return <ScrollText className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
  }
}

function AssuranceTiltCard({
  pillar,
  index,
  reducedMotion,
}: {
  pillar: AssurancePillar;
  index: number;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const tiltX = (0.5 - py) * 7;
    const tiltY = (px - 0.5) * 7;

    node.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    node.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    node.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    node.style.setProperty("--glare", "1");
  };

  const handlePointerLeave = () => {
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--glare", "0");
  };

  return (
    <motion.li
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,
        delay: reducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <div className="h-full [perspective:1100px]">
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#F4F8FF]/[0.08] bg-[#0B1220] p-7 [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] shadow-[0_24px_60px_-28px_rgba(2,6,14,0.85)] transition-[transform,border-color] duration-300 ease-out will-change-transform hover:border-[#00D9FF]/30"
        >
          {/* Top hairline gleam matching reference obsidian bento cards */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/70 to-transparent"
          />

          <span className="flex size-12 items-center justify-center rounded-full bg-[#00E6B8]/12 text-[#00E6B8] ring-1 ring-[#00D9FF]/20">
            <PillarIcon id={pillar.icon} />
          </span>

          <h3 className="mt-14 text-[20px] leading-tight font-medium tracking-[-0.02em] text-[#F4F8FF] lg:mt-20">
            {pillar.title}
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#F4F8FF]/62">
            {pillar.description}
          </p>

          {/* Radial pointer-tracked glare highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 [background:radial-gradient(360px_circle_at_var(--glare-x,50%)_var(--glare-y,50%),rgba(0,217,255,0.12),transparent_62%)]"
            style={{ opacity: "var(--glare, 0)" }}
          />
        </div>
      </div>
    </motion.li>
  );
}

export function EngineeringAssurance() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);

  const reducedMotion = useReducedMotionPreference();

  // SplitType masked typography entrance reveal + description fade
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
      id="privacy"
      ref={sectionRef}
      aria-labelledby="assurance-title"
      className="relative scroll-mt-24 bg-[#070B13] pb-24 text-[#F4F8FF] sm:pb-36"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-16">
          <div>
            <h2
              id="assurance-title"
              ref={headingRef}
              className="max-w-[18ch] text-[34px] font-normal leading-[1.06] tracking-[-0.04em] text-[#F4F8FF] sm:text-[44px] lg:text-[clamp(46px,4.1vw,58px)]"
            >
              {ASSURANCE_COPY.heading}
            </h2>
          </div>
          <div>
            <p
              ref={copyRef}
              className="max-w-[490px] text-[17px] leading-[1.62] text-[#F4F8FF]/62 lg:pb-1.5"
            >
              {ASSURANCE_COPY.description}
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {ASSURANCE_PILLARS.map((pillar, idx) => (
            <AssuranceTiltCard
              key={pillar.id}
              pillar={pillar}
              index={idx}
              reducedMotion={reducedMotion}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
