"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Check,
  Flame,
  Info,
  PawPrint,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import type { LodgeDictionary, RoomCard } from "@/data/jedinstvoTypes";
import { LIVE_MENU_PREVIEW } from "@/data/liveMenuData";
import { ForestSunlightCanvas } from "@/components/motion/ForestSunlightCanvas";
import { SeasonalActivitiesSection } from "@/components/sections/SeasonalActivitiesSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RoomsAndDiningSectionProps {
  dict: LodgeDictionary;
  onSelectRoomForBooking: (roomId: RoomCard["id"]) => void;
  onSelectTabForBooking: (tab: "stay" | "table" | "event" | "tour") => void;
}

export function RoomsAndDiningSection({
  dict,
  onSelectRoomForBooking,
  onSelectTabForBooking,
}: RoomsAndDiningSectionProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [bunkPricingMode, setBunkPricingMode] = useState<"room" | "bed">("room");
  const [showMenuPreview, setShowMenuPreview] = useState<boolean>(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        "[data-room-card]",
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: "#smestaj", start: "top 80%", once: true },
        }
      );

      gsap.fromTo(
        "[data-dining-item]",
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "#restoran", start: "top 80%", once: true },
        }
      );
    },
    { scope: wrapRef }
  );

  return (
    <div
      ref={wrapRef}
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-20 py-10 sm:py-14"
    >
      <section id="smestaj" className="scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2.5px] w-9 rounded-full bg-[#6e1919]" />
              <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#6e1919]">
                {dict.roomsSection.eyebrow}
              </span>
            </div>
            <h2 className="font-editorial mt-3 text-[32px] sm:text-[40px] font-bold text-[#5e1515]">
              {dict.roomsSection.heading}
            </h2>
          </div>
          <p className="max-w-[500px] text-[15px] leading-[1.6] text-[#5c433a]">
            {dict.roomsSection.subheading}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {dict.roomsSection.rooms.map((room) => {
            const isBunk = room.id === "bunk";
            const displayedPrice =
              isBunk && bunkPricingMode === "bed"
                ? "1.500 РСД / кревет"
                : room.priceLabel;

            return (
              <article
                key={room.id}
                data-room-card
                className="lodge-card lodge-card-interactive card-photo-zoom specular-frame flex flex-col overflow-hidden rounded-[24px]"
              >
                <div
                  data-cursor-pill={dict.roomsSection.chooseRoomCta}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#e8d9c5]"
                >
                  <img
                    src={room.image}
                    alt={room.alt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out"
                  />
                  <span className="absolute top-3.5 right-3.5 rounded-full bg-[#faf3e8]/95 border border-[#dfc9ae] px-3 py-1 text-[12.5px] font-extrabold text-[#6e1919] shadow-sm tabular-nums">
                    {displayedPrice}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-[22px] font-bold text-[#5e1515]">
                      {room.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#6e1919] shrink-0">
                      <Users className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
                      {room.guests}
                    </span>
                  </div>

                  {isBunk && (
                    <div className="mt-2.5 inline-flex self-start rounded-full border border-[#d8c3aa] bg-[#f3e7d5] p-0.5 text-[11.5px] font-bold">
                      <button
                        type="button"
                        onClick={() => setBunkPricingMode("room")}
                        className={`rounded-full px-2.5 py-0.5 transition-colors cursor-pointer ${
                          bunkPricingMode === "room"
                            ? "bg-[#6e1919] text-[#faf3e8]"
                            : "text-[#5c433a]"
                        }`}
                      >
                        Цела соба
                      </button>
                      <button
                        type="button"
                        onClick={() => setBunkPricingMode("bed")}
                        className={`rounded-full px-2.5 py-0.5 transition-colors cursor-pointer ${
                          bunkPricingMode === "bed"
                            ? "bg-[#6e1919] text-[#faf3e8]"
                            : "text-[#5c433a]"
                        }`}
                      >
                        По кревету (групе)
                      </button>
                    </div>
                  )}

                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#4a342c]">
                    {room.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#e5d5c1] pt-4 flex-1">
                    {room.specs.map((spec, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#2b1814]"
                      >
                        <Check
                          className="h-4 w-4 text-[#6e1919] shrink-0 mt-0.5 stroke-[2.4]"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectRoomForBooking(room.id);
                      document
                        .getElementById("rezervacije")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#6e1919] bg-[#faf3e8] px-4 py-2.5 text-[14px] font-bold text-[#6e1919] transition-colors duration-150 hover:bg-[#6e1919] hover:text-[#faf3e8] cursor-pointer"
                  >
                    <span>{dict.roomsSection.chooseRoomCta}</span>
                    <ArrowRight
                      className="h-4 w-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-[22px] bg-[#f5e5dd] border border-[#e3c8bb] p-6 flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#6e1919] text-[#faf3e8]">
              <PawPrint className="h-6 w-6 stroke-[2]" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-editorial text-[20px] font-bold text-[#6e1919]">
                {dict.roomsSection.petTitle}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-[#3d231c]">
                {dict.roomsSection.petBody}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[22px] bg-[#e4e8dc] border border-[#cad3be] p-6">
            <div className="flex items-center gap-2 text-[#213d30]">
              <Info className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
              <h3 className="font-editorial text-[19px] font-bold">
                {dict.roomsSection.rulesTitle}
              </h3>
            </div>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {dict.roomsSection.rules.map((rule, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[13.5px] font-medium text-[#1f3329]"
                >
                  <Check
                    className="h-4 w-4 text-[#213d30] shrink-0 mt-0.5 stroke-[2.5]"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="restoran"
        className="relative overflow-hidden scroll-mt-24 rounded-[30px] bg-[#f3e7d5] border border-[#dfc9ae] p-6 sm:p-10 lg:p-12"
      >
        <ForestSunlightCanvas
          mode="firepit"
          className="absolute inset-0 h-full w-full z-0"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5" data-dining-item>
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

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4" data-dining-item>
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

            <div className="specular-frame card-photo-zoom relative overflow-hidden rounded-[20px] photo-frame aspect-[4/3] bg-[#eadbc8]">
              <img
                src="/media/concept/restoran-separe.webp"
                alt="Ретро планински сепаре у ресторану Јединство"
                className="h-full w-full object-cover transition-transform duration-700 ease-out"
              />
            </div>

            <div className="specular-frame card-photo-zoom relative overflow-hidden rounded-[20px] photo-frame aspect-[4/3] bg-[#eadbc8]">
              <img
                src="/media/concept/hrana-palenta-gulas.webp"
                alt="Домаћи гулаш са палентом у ресторану Јединство"
                className="h-full w-full object-cover transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>

        {showMenuPreview && (
          <div className="relative z-10 mt-8 border-t border-[#dcc6ac] pt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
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

      <SeasonalActivitiesSection dict={dict} />
    </div>
  );
}
