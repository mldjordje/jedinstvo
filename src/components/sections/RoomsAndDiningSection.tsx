"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check, Info, PawPrint, Users } from "lucide-react";
import type { LodgeDictionary, RoomCard } from "@/data/jedinstvoTypes";
import { DiningAndFirepitSection } from "@/components/sections/DiningAndFirepitSection";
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

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-room-stack-card]");
        cards.forEach((card, index) => {
          const nextCard = cards[index + 1];
          if (!nextCard) return;

          gsap.to(card, {
            scale: 0.935 + index * 0.02,
            y: -18,
            filter: "brightness(0.92)",
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 76%",
              end: "top 18%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div
      ref={wrapRef}
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-20 py-10 sm:py-14"
    >
      <section id="smestaj" className="scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2.5px] w-9 rounded-full bg-[#6e1919]" />
              <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#6e1919]">
                {dict.roomsSection.eyebrow}
              </span>
            </div>
            <h2 className="font-editorial mt-3 text-[32px] sm:text-[42px] font-bold text-[#5e1515]">
              {dict.roomsSection.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {dict.roomsSection.rooms.map((r, idx) => (
              <a
                key={r.id}
                href={`#room-card-${r.id}`}
                className="rounded-full bg-[#f3e7d5] border border-[#dfc9ae] px-3.5 py-1.5 text-[12.5px] font-bold text-[#5e1515] hover:bg-[#6e1919] hover:text-[#faf3e8] transition-colors"
              >
                0{idx + 1} · {r.name}
              </a>
            ))}
          </div>
        </div>

        <p className="mt-3 max-w-[620px] text-[15px] leading-[1.6] text-[#5c433a]">
          {dict.roomsSection.subheading}
        </p>

        <div className="mt-9 space-y-6 lg:space-y-10 relative">
          {dict.roomsSection.rooms.map((room, idx) => {
            const isBunk = room.id === "bunk";
            const displayedPrice =
              isBunk && bunkPricingMode === "bed"
                ? "1.500 РСД / кревет"
                : room.priceLabel;

            return (
              <article
                key={room.id}
                id={`room-card-${room.id}`}
                data-room-stack-card
                style={{ top: `${96 + idx * 22}px` }}
                className="lg:sticky origin-top lodge-card card-photo-zoom specular-frame overflow-hidden rounded-[28px] grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_54px_-22px_rgba(43,24,20,0.28)] will-change-transform scroll-mt-28"
              >
                <div
                  data-cursor-pill={dict.roomsSection.chooseRoomCta}
                  className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[370px] w-full overflow-hidden bg-[#e8d9c5]"
                >
                  <img
                    src={room.image}
                    alt={room.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#241614]/82 backdrop-blur-md px-3.5 py-1 text-[11.5px] font-extrabold tracking-[0.12em] uppercase text-[#f0b25b]">
                    <span>0{idx + 1} / 03</span>
                    <span>·</span>
                    <span>{room.guests}</span>
                  </div>
                  <span className="absolute top-4 right-4 rounded-full bg-[#faf3e8]/96 border border-[#dfc9ae] px-4 py-1.5 text-[13.5px] font-extrabold text-[#6e1919] shadow-md tabular-nums">
                    {displayedPrice}
                  </span>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-9 bg-[#f8f0e4]">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-[26px] sm:text-[30px] font-bold text-[#5e1515]">
                        {room.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#6e1919] shrink-0">
                        <Users className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                        {room.guests}
                      </span>
                    </div>

                    {isBunk && (
                      <div className="mt-3 inline-flex self-start rounded-full border border-[#d8c3aa] bg-[#f3e7d5] p-0.5 text-[12px] font-bold">
                        <button
                          type="button"
                          onClick={() => setBunkPricingMode("room")}
                          className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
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
                          className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                            bunkPricingMode === "bed"
                              ? "bg-[#6e1919] text-[#faf3e8]"
                              : "text-[#5c433a]"
                          }`}
                        >
                          По кревету (групе)
                        </button>
                      </div>
                    )}

                    <p className="mt-3 text-[15px] leading-[1.6] text-[#4a342c]">
                      {room.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#e5d5c1] pt-4">
                      {room.specs.map((spec, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-[14px] text-[#2b1814]"
                        >
                          <Check
                            className="h-4 w-4 text-[#6e1919] shrink-0 mt-0.5 stroke-[2.4]"
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectRoomForBooking(room.id);
                      document
                        .getElementById("rezervacije")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-7 btn-burgundy-lodge group inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-bold cursor-pointer"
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

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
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

      <DiningAndFirepitSection
        dict={dict}
        onSelectTabForBooking={onSelectTabForBooking}
      />

      <SeasonalActivitiesSection dict={dict} />
    </div>
  );
}
