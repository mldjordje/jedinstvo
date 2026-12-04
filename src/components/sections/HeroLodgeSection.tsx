"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  Leaf,
  Mountain,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import type { FeatureStat, LodgeDictionary } from "@/data/jedinstvoTypes";
import { ForestSunlightCanvas } from "@/components/motion/ForestSunlightCanvas";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

function FeatureIcon({ type }: { type: FeatureStat["icon"] }) {
  const cls =
    "h-6 w-6 text-[#6e1919] stroke-[1.85] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110";
  switch (type) {
    case "bed":
      return <BedDouble className={cls} aria-hidden="true" />;
    case "utensils":
      return <UtensilsCrossed className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "calendar":
      return <CalendarDays className={cls} aria-hidden="true" />;
    case "mountain":
      return <Mountain className={cls} aria-hidden="true" />;
    case "leaf":
      return <Leaf className={cls} aria-hidden="true" />;
  }
}

const FEATURE_TARGETS = [
  "#smestaj",
  "#restoran",
  "#smestaj",
  "#aktivnosti",
  "#staze",
  "#o-nama",
];

export function HeroLodgeSection({ dict }: { dict: LodgeDictionary }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const copyWrapRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const statsBarRef = useRef<HTMLDivElement | null>(null);
  const primaryBtnRef = useRef<HTMLAnchorElement | null>(null);
  const secondaryBtnRef = useRef<HTMLAnchorElement | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // 1. SplitText Masked Character + Line Choreography on Hero Masthead
      const titleSplit = SplitText.create(titleRef.current, {
        type: "chars",
        mask: "chars",
        charsClass: "inline-block",
      });
      const subSplit = SplitText.create(subtitleRef.current, {
        type: "words",
        mask: "words",
        wordsClass: "inline-block",
      });

      const introTl = gsap.timeline({ delay: 0.92 });
      introTl
        .fromTo(
          "[data-hero-eyebrow]",
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.55, ease: "power3.out" }
        )
        .fromTo(
          titleSplit.chars,
          { yPercent: 115, rotateZ: 3, autoAlpha: 0 },
          {
            yPercent: 0,
            rotateZ: 0,
            autoAlpha: 1,
            duration: 0.82,
            stagger: 0.036,
            ease: "power4.out",
          },
          "-=0.35"
        )
        .fromTo(
          subSplit.words,
          { yPercent: 110, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.68,
            stagger: 0.04,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .fromTo(
          "[data-hero-meta]",
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .fromTo(
          "[data-hero-stat]",
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.58,
            stagger: { each: 0.045, from: "center" },
            ease: "power3.out",
          },
          "-=0.42"
        );

      // 2. Scroll-Scrubbed Multi-Plane Aperture Expansion
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top+=72",
            end: "bottom top+=80",
            scrub: 0.85,
          },
        });

        scrubTl
          .fromTo(
            frameRef.current,
            { clipPath: "inset(0% 0% 0% 0% round 32px)" },
            { clipPath: "inset(2% 1.5% 4% 1.5% round 44px)", ease: "none" },
            0
          )
          .fromTo(
            bgImgRef.current,
            { scale: 1.12, yPercent: -3 },
            { scale: 1.0, yPercent: 11, ease: "none" },
            0
          )
          .to(
            copyWrapRef.current,
            { yPercent: -16, autoAlpha: 0.35, ease: "none" },
            0
          )
          .to(
            statsBarRef.current,
            { y: -26, ease: "none" },
            0
          );
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          bgImgRef.current,
          { scale: 1.08, yPercent: -2 },
          {
            scale: 1.0,
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });

      // 3. Fine-pointer magnetic buttons
      const cleanups: Array<() => void> = [];
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        [primaryBtnRef.current, secondaryBtnRef.current].forEach((btn) => {
          if (!btn) return;
          const xTo = gsap.quickTo(btn, "x", { duration: 0.38, ease: "power3.out" });
          const yTo = gsap.quickTo(btn, "y", { duration: 0.38, ease: "power3.out" });
          const onMove = (e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            xTo((e.clientX - r.left - r.width / 2) * 0.2);
            yTo((e.clientY - r.top - r.height / 2) * 0.26);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };
          btn.addEventListener("pointermove", onMove);
          btn.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            btn.removeEventListener("pointermove", onMove);
            btn.removeEventListener("pointerleave", onLeave);
          });
        });
      }

      return () => {
        titleSplit.revert();
        subSplit.revert();
        mm.revert();
        cleanups.forEach((fn) => fn());
      };
    },
    { scope: sectionRef, dependencies: [dict.hero.title, dict.hero.subtitle] }
  );

  return (
    <section
      id="pocetna"
      ref={sectionRef}
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-2 pb-10"
    >
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] photo-frame shadow-[0_26px_60px_-22px_rgba(43,24,20,0.42)] min-h-[530px] sm:min-h-[590px] lg:min-h-[640px] flex items-center"
      >
        <img
          ref={bgImgRef}
          src="/media/DSC00118-3-scaled.webp"
          alt="Планинарски дом Јединство на Фрушкој гори"
          fetchPriority="high"
          className="absolute inset-0 h-[116%] w-full -top-[7%] object-cover object-[64%_center] sm:object-center select-none will-change-transform"
        />

        <ForestSunlightCanvas
          mode="sunbeams"
          className="absolute inset-0 h-full w-full z-[2]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[3] bg-gradient-to-r from-[#17231e]/84 via-[#1f2922]/38 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[3] bg-gradient-to-t from-[#1c110d]/52 via-transparent to-transparent"
        />

        <div
          ref={copyWrapRef}
          className="relative z-10 w-full px-6 sm:px-12 lg:px-16 pt-12 pb-24 sm:pb-28 max-w-[680px] will-change-transform"
        >
          <div
            data-hero-eyebrow
            className="inline-flex items-center gap-2.5 rounded-full bg-[#faf3e8]/15 backdrop-blur-sm border border-[#faf3e8]/28 px-3.5 py-1 text-[11.5px] font-bold tracking-[0.15em] uppercase text-[#faf3e8]"
          >
            <span className="h-2 w-2 rounded-full bg-[#f0b25b] shadow-[0_0_10px_#f0b25b]" />
            {dict.hero.eyebrow}
          </div>

          <h1
            ref={titleRef}
            className="hero-jedinstvo-masthead mt-4 text-[44px] sm:text-[64px] lg:text-[80px] font-extrabold leading-[1.02] tracking-[0.02em]"
          >
            {dict.hero.title}
          </h1>

          <p
            ref={subtitleRef}
            className="italic mt-4 text-[21px] sm:text-[27px] font-bold leading-[1.28] text-[#faf3e8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] max-w-[490px]"
          >
            {dict.hero.subtitle}
          </p>

          <p
            data-hero-meta
            className="mt-2.5 text-[13px] font-semibold tracking-[0.04em] text-[#f3e7d5]/92"
          >
            {dict.hero.heritageBadge} · 0% провизије за директне резервације
          </p>

          <div
            data-hero-meta
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <a
              ref={primaryBtnRef}
              href="#rezervacije"
              className="btn-amber-lodge group inline-flex items-center gap-2.5 rounded-full pl-5 pr-6 py-3.5 text-[15px] font-bold"
            >
              <BedDouble className="h-4.5 w-4.5 stroke-[2.1]" aria-hidden="true" />
              <span>{dict.hero.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              ref={secondaryBtnRef}
              href="#staze"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#faf3e8]/72 bg-[#1b241e]/42 backdrop-blur-sm pl-5 pr-6 py-3.5 text-[15px] font-semibold text-[#faf3e8] transition-colors duration-150 hover:bg-[#faf3e8]/20"
            >
              <Mountain className="h-4.5 w-4.5 stroke-[2]" aria-hidden="true" />
              <span>{dict.hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Overlapping Velocity-Linked 6-Item Capacity Bar */}
      <div
        ref={statsBarRef}
        className="relative z-20 mx-auto -mt-12 sm:-mt-14 max-w-[1200px] px-2 sm:px-6 will-change-transform"
      >
        <div className="rounded-[22px] bg-[#f3e7d5]/96 backdrop-blur-md border border-[#dfc9ae] shadow-[0_22px_48px_-18px_rgba(43,24,20,0.28)] px-3 py-4 sm:px-4 sm:py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 divide-y sm:divide-y-0 lg:divide-x divide-[#dcc6ac]">
            {dict.features.map((feat, idx) => (
              <a
                key={idx}
                href={FEATURE_TARGETS[idx] || "#rezervacije"}
                data-hero-stat
                className={`group flex flex-col items-center text-center px-3 rounded-xl transition-colors hover:bg-[#faf3e8]/70 py-1 ${
                  idx > 1 ? "pt-3 sm:pt-1" : ""
                }`}
              >
                <FeatureIcon type={feat.icon} />
                <span className="mt-2 text-[14px] font-bold text-[#3d1412] group-hover:text-[#6e1919] leading-tight">
                  {feat.title}
                </span>
                <span className="mt-0.5 text-[12.5px] font-medium text-[#5c433a] leading-snug tabular-nums">
                  {feat.subtitle}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
