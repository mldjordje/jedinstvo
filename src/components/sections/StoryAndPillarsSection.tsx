"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, MapPin } from "lucide-react";
import type { LodgeDictionary } from "@/data/jedinstvoTypes";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function StoryAndPillarsSection({ dict }: { dict: LodgeDictionary }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const storyPhotoRef = useRef<HTMLDivElement | null>(null);
  const storyImgRef = useRef<HTMLImageElement | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        "[data-story-item]",
        { y: 24, autoAlpha: 0, filter: "blur(5px)" },
        {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 0.82,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      // Clip-path curtain reveal + counter-scale on story photo
      if (storyPhotoRef.current && storyImgRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: storyPhotoRef.current,
            start: "top 82%",
            once: true,
          },
        });
        tl.fromTo(
          storyPhotoRef.current,
          { clipPath: "inset(0% 0% 100% 0% round 26px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 26px)",
            duration: 1.05,
            ease: "power4.out",
          }
        ).fromTo(
          storyImgRef.current,
          { scale: 1.1 },
          { scale: 1.0, duration: 1.2, ease: "power3.out" },
          0
        );
      }

      gsap.fromTo(
        "[data-pillar-card]",
        { y: 28, autoAlpha: 0, scale: 0.98 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-pillars-grid]",
            start: "top 84%",
            once: true,
          },
        }
      );
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
      {/* 1. Asymmetric Editorial Story Split */}
      <section id="o-nama" className="py-12 sm:py-16 lg:py-20 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div data-story-item className="flex items-center gap-3">
              <span className="h-[2.5px] w-9 rounded-full bg-[#6e1919]" />
              <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#6e1919]">
                {dict.story.eyebrow}
              </span>
            </div>

            <h2
              data-story-item
              className="font-editorial mt-4 text-[32px] sm:text-[40px] font-bold leading-[1.15] text-[#5e1515] text-balance"
            >
              {dict.story.heading}
            </h2>

            <p
              data-story-item
              className="mt-5 text-[16px] leading-[1.68] text-[#2b1814] text-pretty"
            >
              {dict.story.body}
            </p>

            <p
              data-story-item
              className="mt-3.5 text-[15px] leading-[1.65] text-[#5c433a] text-pretty"
            >
              {dict.story.bodySecond}
            </p>

            <div
              data-story-item
              className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl bg-[#f3e7d5] border border-[#e2d1bc] p-3.5"
            >
              {dict.story.distances.map((d) => (
                <div key={d.label} className="flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#6e1919]">
                    {d.label}
                  </span>
                  <span className="mt-0.5 text-[13px] font-semibold text-[#2b1814] tabular-nums">
                    {d.value}
                  </span>
                </div>
              ))}
            </div>

            <div data-story-item className="mt-7">
              <a
                href="#smestaj"
                className="btn-burgundy-lodge group inline-flex items-center gap-2.5 rounded-full pl-6 pr-5 py-3 text-[14.5px] font-semibold"
              >
                <span>{dict.story.cta}</span>
                <ArrowRight
                  className="h-4 w-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              ref={storyPhotoRef}
              className="specular-frame relative overflow-hidden rounded-[26px] photo-frame shadow-[0_22px_50px_-20px_rgba(43,24,20,0.3)] aspect-[16/10] bg-[#e9dccc]"
            >
              <img
                ref={storyImgRef}
                src="/media/concept/hikers-fruska-gora.webp"
                alt="Поглед са стаза Фрушке горе у близини Планинарског дома Јединство"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto inline-flex items-center gap-2 rounded-full bg-[#faf3e8]/92 backdrop-blur-md border border-[#dfc9ae] px-4 py-2 text-[12.5px] font-semibold text-[#3d1412] shadow-sm">
                <MapPin className="h-4 w-4 text-[#6e1919] shrink-0" aria-hidden="true" />
                <span>Заселак Јулиска 3 · Иришки венац · НП Фрушка гора</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. „Шта ти нудимо?“ 3-Pillar Section */}
      <section className="py-10 sm:py-14">
        <div className="flex flex-col items-center text-center">
          <span className="h-[2.5px] w-12 rounded-full bg-[#6e1919]" />
          <h2 className="font-editorial mt-3.5 text-[32px] sm:text-[38px] font-bold text-[#5e1515]">
            {dict.pillarsHeading}
          </h2>
        </div>

        <div
          data-pillars-grid
          className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7"
        >
          {dict.pillars.map((pillar) => (
            <a
              key={pillar.id}
              href={pillar.href}
              data-pillar-card
              className="lodge-card lodge-card-interactive card-photo-zoom specular-frame group flex flex-col overflow-hidden rounded-[24px]"
            >
              <div
                data-cursor-pill={`${pillar.title} →`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#eadbc8]"
              >
                <img
                  src={pillar.image}
                  alt={pillar.alt}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out"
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
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0b25b] border border-[#6e1919]/35 text-[#4e1010] transition-transform duration-200 group-hover:translate-x-1"
                >
                  <ArrowRight className="h-4.5 w-4.5 stroke-[2.2]" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
