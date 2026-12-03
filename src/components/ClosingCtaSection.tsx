"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Phone } from "lucide-react";
import { CLOSING_CTA_COPY } from "@/lib/closing";
import { HeroCanvas } from "@/components/HeroCanvas";
import { LaptopShowcase } from "@/components/LaptopShowcase";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

gsap.registerPlugin(ScrollTrigger);

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function ClosingCtaSection() {
  const outerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(1);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const outerEl = outerRef.current;
    const stageEl = stageRef.current;
    if (!outerEl || !stageEl) return;

    const applyProgress = (raw: number) => {
      const p = clamp01(raw);
      // Mirror HeroCanvas glow intensity cleanly: brighter while laptop peeks, calmer when headline lands
      progressRef.current = 1 - p * 0.72;

      const closeEase = smoothstep(0.08, 0.72, p);
      const copyEase = smoothstep(0.32, 0.76, p);

      const lidOpen = 1 - closeEase;
      const lidLift = 1 - closeEase * 0.72;
      const lidWake = clamp01(1 - closeEase * 1.45);
      const wordOpacity = clamp01(1 - closeEase * 1.45);
      const copyY = (1 - copyEase) * 28;

      stageEl.style.setProperty("--lid-open", lidOpen.toFixed(4));
      stageEl.style.setProperty("--lid-lift", lidLift.toFixed(4));
      stageEl.style.setProperty("--lid-wake", lidWake.toFixed(4));
      stageEl.style.setProperty("--word-opacity", wordOpacity.toFixed(4));
      stageEl.style.setProperty("--cta-copy-opacity", copyEase.toFixed(4));
      stageEl.style.setProperty("--cta-copy-y", `${copyY.toFixed(2)}px`);
      stageEl.dataset.ctaVisible = copyEase > 0.25 ? "true" : "false";
    };

    if (reducedMotion) {
      applyProgress(1);
      return;
    }

    applyProgress(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: outerEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }, outerEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={outerRef}
      aria-labelledby="cta-title"
      className={
        reducedMotion
          ? "relative overflow-hidden bg-[#070B13] py-28 text-[#F4F8FF]"
          : "relative h-[185svh] bg-[#070B13] text-[#F4F8FF]"
      }
    >
      {/* Direct anchor at the resting bottom viewport where Closing CTA is centered */}
      <div
        id="contact"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[100svh]"
      />

      <div
        ref={stageRef}
        data-cta-visible={reducedMotion ? "true" : "false"}
        className={
          reducedMotion
            ? "relative mx-auto flex flex-col items-center px-5 py-14 text-center"
            : "group/closing sticky top-0 flex h-[100svh] min-h-[580px] w-full flex-col justify-end overflow-hidden px-5 pt-24 pb-4 text-center sm:px-6 sm:pt-28"
        }
      >
        <HeroCanvas progressRef={progressRef} reducedMotion={reducedMotion} />

        {/* Smooth top vignette so aurora merges seamlessly from the FAQ section above */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[34svh] bg-gradient-to-b from-[#070B13] via-[#070B13]/78 to-transparent"
        />

        {/* Smooth bottom vignette so aurora & chassis dissolve seamlessly into the Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[36svh] bg-gradient-to-t from-[#070B13] via-[#070B13]/85 to-transparent"
        />

        {/* Photorealistic Techno Dorbit Laptop settling smoothly shut as CTA rises */}
        {!reducedMotion && (
          <div className="relative z-10 flex w-full justify-center pb-[1svh]">
            <LaptopShowcase reducedMotion={false} />
          </div>
        )}

        {/* Centered Closing CTA Headline + Actions */}
        <div
          className={
            reducedMotion
              ? "relative z-20 mx-auto flex max-w-[780px] flex-col items-center text-center"
              : "pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[100svh] min-h-[580px] flex-col items-center justify-center px-5 text-center group-data-[cta-visible=true]/closing:pointer-events-auto"
          }
          style={
            reducedMotion
              ? undefined
              : {
                  opacity: "var(--cta-copy-opacity, 0)",
                  transform: "translate3d(0, var(--cta-copy-y, 28px), 0)",
                }
          }
        >
          <h2
            id="cta-title"
            className="max-w-[16ch] text-balance text-[clamp(2.25rem,4.4vw,4.75rem)] leading-[1.08] font-normal tracking-[-0.04em] text-[#F4F8FF]"
          >
            {CLOSING_CTA_COPY.heading}
          </h2>

          <p className="mt-6 max-w-[28rem] text-[15px] leading-relaxed text-pretty text-[#F4F8FF]/84 sm:mt-7 sm:text-[16px]">
            {CLOSING_CTA_COPY.subtitle}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:mt-11 sm:flex-row">
            <a
              href={CLOSING_CTA_COPY.primaryHref}
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#F4F8FF] px-6 text-[15px] leading-none font-medium whitespace-nowrap text-[#070B13] shadow-[0_14px_34px_rgba(3,7,18,0.45)] transition-[background-color,transform] duration-200 hover:bg-[#F4F8FF]/88 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF] active:scale-[0.98]"
            >
              <span>{CLOSING_CTA_COPY.primaryLabel}</span>
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>

            <a
              href={CLOSING_CTA_COPY.secondaryHref}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-[#F4F8FF]/18 bg-[#F4F8FF]/[0.08] px-6 text-[15px] leading-none font-medium whitespace-nowrap text-[#F4F8FF] backdrop-blur-md transition-[background-color,border-color,transform] duration-200 hover:border-[#00D9FF]/40 hover:bg-[#F4F8FF]/[0.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF] active:scale-[0.98]"
            >
              <Phone className="size-4 text-[#00E6B8]" strokeWidth={1.7} aria-hidden="true" />
              <span>{CLOSING_CTA_COPY.secondaryLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
