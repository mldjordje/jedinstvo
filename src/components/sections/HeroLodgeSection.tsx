"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

gsap.registerPlugin(ScrollTrigger, useGSAP);

function FeatureIcon({ type }: { type: FeatureStat["icon"] }) {
  const cls = "h-6 w-6 text-[#6e1919] stroke-[1.85] transition-transform duration-200 group-hover:scale-110";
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
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const primaryBtnRef = useRef<HTMLAnchorElement | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ delay: 0.78 });
      tl.fromTo(
        "[data-hero-reveal]",
        { y: 20, autoAlpha: 0, filter: "blur(6px)" },
        {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
        }
      ).fromTo(
        "[data-hero-stat]",
        { y: 18, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.65,
          stagger: 0.055,
          ease: "power3.out",
        },
        "-=0.45"
      );

      if (bgImgRef.current && sectionRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { scale: 1.07, yPercent: -2 },
          {
            scale: 1.0,
            yPercent: 9,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      // Subtle magnetic pull on primary hero CTA (fine pointers only)
      const btn = primaryBtnRef.current;
      if (btn && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
        const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.16);
          yTo((e.clientY - r.top - r.height / 2) * 0.22);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };
        btn.addEventListener("pointermove", onMove);
        btn.addEventListener("pointerleave", onLeave);
        return () => {
          btn.removeEventListener("pointermove", onMove);
          btn.removeEventListener("pointerleave", onLeave);
        };
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="pocetna"
      ref={sectionRef}
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-2 pb-10"
    >
      {/* Rounded Panoramic Hero Card with Golden-Hour Forest Sunlight Canvas */}
      <div className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] photo-frame shadow-[0_26px_60px_-22px_rgba(43,24,20,0.4)] min-h-[520px] sm:min-h-[580px] lg:min-h-[630px] flex items-center">
        <img
          ref={bgImgRef}
          src="/media/DSC00118-3-scaled.webp"
          alt="Планинарски дом Јединство на Фрушкој гори"
          fetchPriority="high"
          className="absolute inset-0 h-[114%] w-full -top-[6%] object-cover object-[64%_center] sm:object-center select-none"
        />

        {/* Living golden-hour Fruška Gora sunbeams & drifting forest pollen */}
        <ForestSunlightCanvas
          mode="sunbeams"
          className="absolute inset-0 h-full w-full z-[2]"
        />

        {/* Editorial directional dusk/golden-hour scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[3] bg-gradient-to-r from-[#17231e]/82 via-[#1f2922]/36 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[3] bg-gradient-to-t from-[#1c110d]/50 via-transparent to-transparent"
        />

        {/* Hero Copy Block */}
        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 pt-12 pb-24 sm:pb-28 max-w-[660px]">
          <div
            data-hero-reveal
            className="inline-flex items-center gap-2.5 rounded-full bg-[#faf3e8]/15 backdrop-blur-sm border border-[#faf3e8]/28 px-3.5 py-1 text-[11.5px] font-bold tracking-[0.15em] uppercase text-[#faf3e8]"
          >
            <span className="h-2 w-2 rounded-full bg-[#f0b25b] shadow-[0_0_10px_#f0b25b]" />
            {dict.hero.eyebrow}
          </div>

          <h1
            data-hero-reveal
            className="hero-jedinstvo-masthead mt-4 text-[44px] sm:text-[64px] lg:text-[78px] font-extrabold leading-[0.98] tracking-[0.03em]"
          >
            {dict.hero.title}
          </h1>

          <p
            data-hero-reveal
            className="italic mt-4 text-[21px] sm:text-[27px] font-bold leading-[1.26] text-[#faf3e8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] max-w-[470px]"
          >
            {dict.hero.subtitle}
          </p>

          <p
            data-hero-reveal
            className="mt-2.5 text-[13px] font-semibold tracking-[0.04em] text-[#f3e7d5]/92"
          >
            {dict.hero.heritageBadge} · 0% провизије за директне резервације
          </p>

          <div
            data-hero-reveal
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
              href="#staze"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#faf3e8]/72 bg-[#1b241e]/42 backdrop-blur-sm pl-5 pr-6 py-3.5 text-[15px] font-semibold text-[#faf3e8] transition-colors duration-150 hover:bg-[#faf3e8]/20"
            >
              <Mountain className="h-4.5 w-4.5 stroke-[2]" aria-hidden="true" />
              <span>{dict.hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Overlapping Interactive 6-Item Capacity Bar */}
      <div className="relative z-20 mx-auto -mt-12 sm:-mt-14 max-w-[1200px] px-2 sm:px-6">
        <div className="rounded-[22px] bg-[#f3e7d5] border border-[#dfc9ae] shadow-[0_20px_44px_-18px_rgba(43,24,20,0.25)] px-3 py-4 sm:px-4 sm:py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 divide-y sm:divide-y-0 lg:divide-x divide-[#dcc6ac]">
            {dict.features.map((feat, idx) => (
              <a
                key={idx}
                href={FEATURE_TARGETS[idx] || "#rezervacije"}
                data-hero-stat
                className={`group flex flex-col items-center text-center px-3 rounded-xl transition-colors hover:bg-[#faf3e8]/55 py-1 ${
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
