"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { LodgeDictionary, SeasonBlock } from "@/data/jedinstvoTypes";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SeasonalActivitiesSectionProps {
  dict: LodgeDictionary;
}

export function SeasonalActivitiesSection({
  dict,
}: SeasonalActivitiesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeSeason, setActiveSeason] =
    useState<SeasonBlock["id"]>("summer");

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        "[data-season-card]",
        { y: 32, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.78,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const handleSelectSeason = (id: SeasonBlock["id"], el: HTMLElement) => {
    setActiveSeason(id);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bullets = el.querySelectorAll("[data-season-bullet]");
    gsap.fromTo(
      bullets,
      { x: -8, autoAlpha: 0.45 },
      {
        x: 0,
        autoAlpha: 1,
        duration: 0.32,
        stagger: 0.045,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  };

  return (
    <section id="aktivnosti" ref={sectionRef} className="scroll-mt-24">
      <div className="flex flex-col items-center text-center max-w-[680px] mx-auto">
        <span className="h-[2.5px] w-12 rounded-full bg-[#6e1919]" />
        <h2 className="font-editorial mt-3.5 text-[32px] sm:text-[38px] font-bold text-[#5e1515]">
          {dict.seasonsSection.heading}
        </h2>
        <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#5c433a]">
          {dict.seasonsSection.subheading}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {dict.seasonsSection.seasons.map((s) => {
          const isSelected = activeSeason === s.id;
          return (
            <button
              key={s.id}
              type="button"
              data-season-card
              onClick={(e) => handleSelectSeason(s.id, e.currentTarget)}
              aria-pressed={isSelected}
              style={{
                transition:
                  "transform 260ms var(--ease-out-ui), background-color 220ms ease, border-color 220ms ease, box-shadow 260ms var(--ease-out-ui)",
              }}
              className={`text-left rounded-[22px] p-5 cursor-pointer border ${
                isSelected
                  ? "bg-[#6e1919] text-[#faf3e8] border-[#4e1010] shadow-[0_22px_44px_-16px_rgba(110,25,25,0.48)] -translate-y-1.5"
                  : "bg-[#f8f0e4] text-[#2b1814] border-[#e2d1bc] hover:border-[#b89778] hover:-translate-y-0.5"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-editorial text-[22px] font-bold">
                  {s.name}
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-bold ${
                    isSelected
                      ? "bg-[#f0b25b] text-[#3d1210]"
                      : "bg-[#f3e7d5] text-[#6e1919]"
                  }`}
                >
                  {s.badge}
                </span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {s.items.map((item, idx) => (
                  <li
                    key={idx}
                    data-season-bullet
                    className={`flex items-start gap-2 text-[13.5px] leading-[1.5] ${
                      isSelected ? "text-[#faf3e8]/92" : "text-[#4a342c]"
                    }`}
                  >
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                        isSelected ? "bg-[#f0b25b]" : "bg-[#6e1919]"
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="mt-10 rounded-[24px] bg-[#f8f0e4] border border-[#e2d1bc] p-6 sm:p-8">
        <h3 className="font-editorial text-[22px] font-bold text-[#5e1515] text-center">
          {dict.seasonsSection.audiencesHeading}
        </h3>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-[#e2d1bc]">
          {dict.seasonsSection.audiences.map((aud, idx) => (
            <div
              key={aud.title}
              className={`${idx > 0 ? "pt-4 sm:pt-0 lg:pl-6" : ""}`}
            >
              <h4 className="text-[16px] font-bold text-[#6e1919]">
                {aud.title}
              </h4>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4a342c]">
                {aud.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
