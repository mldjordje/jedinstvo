"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ArrowRight, MapPin } from "lucide-react";
import type { LodgeDictionary } from "@/data/jedinstvoTypes";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export function StoryAndPillarsSection({ dict }: { dict: LodgeDictionary }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const storySectionRef = useRef<HTMLElement | null>(null);
  const storyHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const storyLeadRef = useRef<HTMLParagraphElement | null>(null);
  const storyImgWrapRef = useRef<HTMLDivElement | null>(null);
  const storyImgRef = useRef<HTMLImageElement | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // 1. Masked SplitText Heading + Scroll-Scrubbed Word Illumination
      const headSplit = SplitText.create(storyHeadingRef.current, {
        type: "words",
        mask: "words",
        wordsClass: "inline-block",
      });
      const leadSplit = SplitText.create(storyLeadRef.current, {
        type: "words",
        wordsClass: "inline-block",
      });

      gsap.fromTo(
        headSplit.words,
        { yPercent: 108, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.78,
          stagger: 0.045,
          ease: "power4.out",
          scrollTrigger: {
            trigger: storySectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      // Apple-style scroll-scrubbed reading illumination across the lead manifesto
      gsap.fromTo(
        leadSplit.words,
        { opacity: 0.26, y: 4 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: storyLeadRef.current,
            start: "top 84%",
            end: "bottom 54%",
            scrub: 0.65,
          },
        }
      );

      // 2. Scroll-Scrubbed Architectural Arch Window Unveil on Story Photo
      if (storyImgWrapRef.current && storyImgRef.current) {
        const archTl = gsap.timeline({
          scrollTrigger: {
            trigger: storyImgWrapRef.current,
            start: "top 88%",
            end: "center 52%",
            scrub: 0.9,
          },
        });

        archTl
          .fromTo(
            storyImgWrapRef.current,
            { clipPath: "inset(14% 11% 14% 11% round 140px 140px 28px 28px)" },
            { clipPath: "inset(0% 0% 0% 0% round 26px)", ease: "none" },
            0
          )
          .fromTo(
            storyImgRef.current,
            { scale: 1.18, yPercent: -5 },
            { scale: 1.0, yPercent: 4, ease: "none" },
            0
          );
      }

      // 3. 3D Perspective Tilt + Radial Sunlight Glare on 3 Pillar Cards
      const cards = gsap.utils.toArray<HTMLElement>("[data-pillar-card]");
      gsap.fromTo(
        cards,
        { y: 44, autoAlpha: 0, rotateX: 6 },
        {
          y: 0,
          autoAlpha: 1,
          rotateX: 0,
          duration: 0.88,
          stagger: 0.11,
          ease: "power4.out",
          scrollTrigger: {
            trigger: "[data-pillars-grid]",
            start: "top 82%",
            once: true,
          },
        }
      );

      const cleanups: Array<() => void> = [];
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        cards.forEach((card) => {
          const rxTo = gsap.quickTo(card, "rotationX", {
            duration: 0.42,
            ease: "power3.out",
          });
          const ryTo = gsap.quickTo(card, "rotationY", {
            duration: 0.42,
            ease: "power3.out",
          });

          const onMove = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            rxTo((0.5 - py) * 7);
            ryTo((px - 0.5) * 7);
            card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
            card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
            card.style.setProperty("--glare-alpha", "1");
          };
          const onLeave = () => {
            rxTo(0);
            ryTo(0);
            card.style.setProperty("--glare-alpha", "0");
          };

          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerleave", onLeave);
          });
        });
      }

      return () => {
        headSplit.revert();
        leadSplit.revert();
        cleanups.forEach((fn) => fn());
      };
    },
    {
      scope: containerRef,
      dependencies: [dict.story.heading, dict.story.body],
    }
  );

  return (
    <div
      ref={containerRef}
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8"
    >
      <section
        id="o-nama"
        ref={storySectionRef}
        className="py-14 sm:py-20 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-[2.5px] w-9 rounded-full bg-[#6e1919]" />
              <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#6e1919]">
                {dict.story.eyebrow}
              </span>
            </div>

            <h2
              ref={storyHeadingRef}
              className="font-editorial mt-4 text-[32px] sm:text-[42px] font-bold leading-[1.14] text-[#5e1515]"
            >
              {dict.story.heading}
            </h2>

            <p
              ref={storyLeadRef}
              className="mt-5 text-[18px] sm:text-[20px] font-semibold leading-[1.58] text-[#2b1814]"
            >
              {dict.story.body}
            </p>

            <p className="mt-3.5 text-[15px] leading-[1.68] text-[#5c433a]">
              {dict.story.bodySecond}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {dict.story.distances.map((dist) => (
                <div
                  key={dist.label}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f3e7d5] border border-[#e0cbb2] px-3.5 py-1.5 text-[13px]"
                >
                  <MapPin
                    className="h-3.5 w-3.5 text-[#6e1919] stroke-[2.2]"
                    aria-hidden="true"
                  />
                  <span className="font-bold text-[#3d1412]">{dist.label}:</span>
                  <span className="text-[#5c433a] font-medium tabular-nums">
                    {dist.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              ref={storyImgWrapRef}
              className="relative overflow-hidden rounded-[26px] photo-frame shadow-[0_24px_56px_-22px_rgba(43,24,20,0.34)] aspect-[16/11] bg-[#e9dac6] will-change-transform"
            >
              <img
                ref={storyImgRef}
                src="/media/concept/hikers-fruska-gora.webp"
                alt="Поглед са стаза Фрушке горе у близини Планинарског дома Јединство"
                className="h-full w-full object-cover will-change-transform"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto inline-flex items-center gap-2 rounded-full bg-[#faf3e8]/92 backdrop-blur-md border border-[#dfc9ae] px-4 py-2 text-[12.5px] font-semibold text-[#3d1412] shadow-sm">
                <MapPin className="h-4 w-4 text-[#6e1919] shrink-0" aria-hidden="true" />
                <span>Заселак Јулиска 3 · Иришки венац · 442m н.в.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="flex flex-col items-center text-center">
          <span className="h-[2.5px] w-12 rounded-full bg-[#6e1919]" />
          <h2 className="font-editorial mt-3.5 text-[32px] sm:text-[38px] font-bold text-[#5e1515]">
            {dict.pillarsHeading}
          </h2>
        </div>

        <div
          data-pillars-grid
          style={{ perspective: "1100px" }}
          className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7"
        >
          {dict.pillars.map((pillar) => (
            <a
              key={pillar.id}
              href={pillar.href}
              data-pillar-card
              className="tilt-glare-card lodge-card card-photo-zoom group relative flex flex-col overflow-hidden rounded-[24px] will-change-transform"
            >
              <div
                aria-hidden="true"
                className="tilt-glare-layer pointer-events-none absolute inset-0 z-20"
              />
              <div
                data-cursor-pill={`${pillar.title} →`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#eadbc8]"
              >
                <img
                  src={pillar.image}
                  alt={pillar.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out"
                />
              </div>

              <div className="flex flex-1 items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <h3 className="font-editorial text-[23px] font-bold text-[#5e1515] group-hover:text-[#8a2323] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#4a342c]">
                    {pillar.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="relative overflow-hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0b25b] border border-[#6e1919]/35 text-[#4e1010]"
                >
                  <ArrowRight className="h-4.5 w-4.5 stroke-[2.2] transition-transform duration-300 ease-out group-hover:translate-x-7" />
                  <ArrowRight className="absolute -translate-x-7 h-4.5 w-4.5 stroke-[2.2] transition-transform duration-300 ease-out group-hover:translate-x-0" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
