"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Flame, UtensilsCrossed } from "lucide-react";
import type { LodgeDictionary } from "@/data/jedinstvoTypes";
import { LIVE_MENU_PREVIEW } from "@/data/liveMenuData";
import { ForestSunlightCanvas } from "@/components/motion/ForestSunlightCanvas";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface DiningAndFirepitSectionProps {
  dict: LodgeDictionary;
  onSelectTabForBooking: (tab: "stay" | "table" | "event" | "tour") => void;
}

export function DiningAndFirepitSection({
  dict,
  onSelectTabForBooking,
}: DiningAndFirepitSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [showMenuPreview, setShowMenuPreview] = useState<boolean>(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          "[data-dining-parallax-left]",
          { y: 26 },
          {
            y: -22,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
        gsap.fromTo(
          "[data-dining-parallax-right]",
          { y: -18 },
          {
            y: 24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="restoran"
      ref={sectionRef}
      className="relative overflow-hidden scroll-mt-24 rounded-[30px] bg-[#f3e7d5] border border-[#dfc9ae] p-6 sm:p-10 lg:p-12"
    >
      <ForestSunlightCanvas
        mode="firepit"
        className="absolute inset-0 h-full w-full z-0"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="h-[2.5px] w-9 rounded-full bg-[#6e1919]" />
            <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#6e1919]">
              {dict.diningSection.eyebrow}
            </span>
          </div>

          <h2 className="font-editorial mt-3.5 text-[30px] sm:text-[38px] font-bold leading-[1.15] text-[#5e1515]">
            {dict.diningSection.heading}
          </h2>

          <p className="mt-4 text-[15.5px] leading-[1.65] text-[#2b1814]">
            {dict.diningSection.body}
          </p>

          <div className="mt-6 space-y-2.5">
            {dict.diningSection.highlights.map((h) => (
              <div
                key={h.label}
                className="flex items-center justify-between rounded-xl bg-[#faf3e8]/92 border border-[#e2d1bc] px-4 py-2.5 text-[14px]"
              >
                <span className="font-bold text-[#5e1515]">{h.label}</span>
                <span className="font-medium text-[#5c433a]">{h.detail}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-[#dcc6ac] pt-5">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#6e1919]">
              {dict.diningSection.cuisineEyebrow}
            </span>
            <h3 className="font-editorial mt-1 text-[21px] font-bold text-[#5e1515]">
              {dict.diningSection.cuisineHeading}
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4a342c]">
              {dict.diningSection.cuisineBody}
            </p>
            <p className="mt-2 text-[13px] italic text-[#6a5349]">
              {dict.diningSection.allergenNote}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onSelectTabForBooking("table");
                document
                  .getElementById("rezervacije")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-amber-lodge inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-[14px] font-bold cursor-pointer"
            >
              <UtensilsCrossed className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              <span>{dict.diningSection.reserveTableCta}</span>
              <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-expanded={showMenuPreview}
              onClick={() => setShowMenuPreview((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-[#6e1919] bg-[#faf3e8] px-4 py-3 text-[13.5px] font-bold text-[#6e1919] hover:bg-[#6e1919] hover:text-[#faf3e8] transition-colors cursor-pointer"
            >
              <span>
                {showMenuPreview
                  ? "Сакриј карту пића и јела"
                  : "Погледај избор из менија"}
              </span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2 specular-frame card-photo-zoom relative overflow-hidden rounded-[22px] photo-frame aspect-[16/9] bg-[#2b1814]">
            <img
              src="/media/concept/letnji-bioskop-firepit.webp"
              alt="Летњи биоскоп на отвореном и fire pit у дворишту дома Јединство"
              className="h-full w-full object-cover transition-transform duration-700 ease-out"
            />
            <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#1c110d]/82 backdrop-blur-sm px-3.5 py-1.5 text-[12.5px] font-semibold text-[#faf3e8]">
              <Flame className="h-3.5 w-3.5 text-[#f0b25b]" aria-hidden="true" />
              Fire pit & Летњи биоскоп (до 100 гостију)
            </span>
          </div>

          <div
            data-dining-parallax-left
            className="specular-frame card-photo-zoom relative overflow-hidden rounded-[20px] photo-frame aspect-[4/3] bg-[#eadbc8] will-change-transform"
          >
            <img
              src="/media/concept/restoran-separe.webp"
              alt="Ретро планински сепаре у ресторану Јединство"
              className="h-full w-full object-cover transition-transform duration-700 ease-out"
            />
          </div>

          <div
            data-dining-parallax-right
            className="specular-frame card-photo-zoom relative overflow-hidden rounded-[20px] photo-frame aspect-[4/3] bg-[#eadbc8] will-change-transform"
          >
            <img
              src="/media/concept/hrana-palenta-gulas.webp"
              alt="Домаћи гулаш са палентом у ресторану Јединство"
              className="h-full w-full object-cover transition-transform duration-700 ease-out"
            />
          </div>
        </div>
      </div>

      {showMenuPreview && (
        <div className="panel-morph-enter relative z-10 mt-8 border-t border-[#dcc6ac] pt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
          {LIVE_MENU_PREVIEW.map((group) => (
            <div
              key={group.cat}
              className="rounded-2xl bg-[#faf3e8] border border-[#e2d1bc] p-5"
            >
              <h4 className="font-editorial text-[18px] font-bold text-[#6e1919]">
                {group.cat}
              </h4>
              <ul className="mt-3.5 divide-y divide-[#eadbc8]">
                {group.items.map((it) => (
                  <li
                    key={it.name}
                    className="py-2.5 flex items-baseline justify-between gap-3 text-[13.5px]"
                  >
                    <div>
                      <span className="font-semibold text-[#2b1814]">
                        {it.name}
                      </span>
                      <span className="ml-2 rounded-full bg-[#f3e7d5] px-2 py-0.5 text-[11px] font-semibold text-[#6a5349]">
                        {it.tag}
                      </span>
                    </div>
                    <span className="font-bold text-[#6e1919] shrink-0 tabular-nums">
                      {it.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
