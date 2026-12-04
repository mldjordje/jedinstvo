"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, PawPrint } from "lucide-react";
import type { LocaleKey, LodgeDictionary, RoomCard } from "@/data/jedinstvoTypes";

export type BookingTab = "stay" | "table" | "event" | "tour";

interface BookingTabFieldsProps {
  dict: LodgeDictionary;
  locale: LocaleKey;
  activeTab: BookingTab;
  selectedRoom: RoomCard["id"];
  onSelectRoom: (room: RoomCard["id"]) => void;
  withPet: boolean;
  onWithPetChange: (val: boolean) => void;
  diningZone: "indoor" | "terrace" | "firepit";
  onDiningZoneChange: (zone: "indoor" | "terrace" | "firepit") => void;
  tableTime: string;
  onTableTimeChange: (val: string) => void;
  eventIdx: number;
  onEventIdxChange: (val: number) => void;
  needProjector: boolean;
  onNeedProjectorChange: (val: boolean) => void;
  tourIdx: number;
  onTourIdxChange: (val: number) => void;
  bikeCount: string;
  onBikeCountChange: (val: string) => void;
  guests: string;
  onGuestsChange: (val: string) => void;
  guestName: string;
  onGuestNameChange: (val: string) => void;
  guestContact: string;
  onGuestContactChange: (val: string) => void;
  nights: number;
  totalStayRsd: number;
}

export function BookingTabFields({
  dict,
  locale,
  activeTab,
  selectedRoom,
  onSelectRoom,
  withPet,
  onWithPetChange,
  diningZone,
  onDiningZoneChange,
  tableTime,
  onTableTimeChange,
  eventIdx,
  onEventIdxChange,
  needProjector,
  onNeedProjectorChange,
  tourIdx,
  onTourIdxChange,
  bikeCount,
  onBikeCountChange,
  guests,
  onGuestsChange,
  guestName,
  onGuestNameChange,
  guestContact,
  onGuestContactChange,
  nights,
  totalStayRsd,
}: BookingTabFieldsProps) {
  const priceSpanRef = useRef<HTMLSpanElement | null>(null);
  const prevPriceRef = useRef<number>(totalStayRsd);

  // Smoothly roll the RSD stay total whenever room type or nights change
  useEffect(() => {
    const el = priceSpanRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = `${totalStayRsd.toLocaleString("sr-RS")} RSD`;
      prevPriceRef.current = totalStayRsd;
      return;
    }

    const proxy = { val: prevPriceRef.current };
    prevPriceRef.current = totalStayRsd;
    const tween = gsap.to(proxy, {
      val: totalStayRsd,
      duration: 0.34,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = `${Math.round(proxy.val).toLocaleString("sr-RS")} RSD`;
      },
    });

    return () => {
      tween.kill();
    };
  }, [totalStayRsd]);

  return (
    <div
      key={activeTab}
      className="panel-morph-enter md:col-span-5 flex flex-col justify-between space-y-3.5"
    >
      {activeTab === "stay" && (
        <>
          <div>
            <label className="block text-[12.5px] font-bold text-[#5e1515] mb-1">
              {dict.bookingSection.roomTypeLabel}
            </label>
            <select
              value={selectedRoom}
              onChange={(e) => onSelectRoom(e.target.value as RoomCard["id"])}
              className="input-lodge w-full rounded-xl px-3 py-2.5 text-[16px] sm:text-[14px] font-semibold text-[#2b1814]"
            >
              {dict.roomsSection.rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.priceLabel})
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-2.5 rounded-xl bg-[#f3e7d5]/70 border border-[#e2d1bc] px-3 py-2 text-[12.5px] font-semibold text-[#3d1412] cursor-pointer">
            <input
              type="checkbox"
              checked={withPet}
              onChange={(e) => onWithPetChange(e.target.checked)}
              className="h-4 w-4 accent-[#6e1919]"
            />
            <PawPrint className="h-3.5 w-3.5 text-[#6e1919] shrink-0" />
            <span>
              {locale === "en"
                ? "Bringing a dog (up to 25 kg)"
                : "Долазимо са псом (до 25 kg)"}
            </span>
          </label>
        </>
      )}

      {activeTab === "table" && (
        <>
          <div>
            <label className="block text-[12.5px] font-bold text-[#5e1515] mb-1">
              {locale === "en" ? "Seating zone" : "Зона ресторана"}
            </label>
            <div className="grid grid-cols-3 gap-1.5 text-[11.5px] font-bold">
              {(
                [
                  { id: "indoor", sr: "Сала (100)", en: "Hall (100)" },
                  { id: "terrace", sr: "Тераса (40)", en: "Terrace" },
                  { id: "firepit", sr: "Fire pit", en: "Fire pit" },
                ] as const
              ).map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => onDiningZoneChange(z.id)}
                  className={`rounded-lg py-1.5 px-2 border transition-colors cursor-pointer ${
                    diningZone === z.id
                      ? "bg-[#6e1919] text-[#faf3e8] border-[#6e1919]"
                      : "bg-[#faf3e8] text-[#4a3128] border-[#cfb89d]"
                  }`}
                >
                  {locale === "en" ? z.en : z.sr}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[12.5px] font-bold text-[#5e1515] mb-1">
              {dict.bookingSection.tableTimeLabel}
            </label>
            <select
              value={tableTime}
              onChange={(e) => onTableTimeChange(e.target.value)}
              className="input-lodge w-full rounded-xl px-3 py-2 text-[16px] sm:text-[14px] font-semibold text-[#2b1814]"
            >
              {["12:00", "13:30", "15:00", "17:00", "19:30"].map((t) => (
                <option key={t} value={t}>
                  {t}h
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      {activeTab === "event" && (
        <>
          <div>
            <label className="block text-[12.5px] font-bold text-[#5e1515] mb-1">
              {dict.bookingSection.eventTypeLabel}
            </label>
            <select
              value={eventIdx}
              onChange={(e) => onEventIdxChange(Number(e.target.value))}
              className="input-lodge w-full rounded-xl px-3 py-2 text-[16px] sm:text-[14px] font-semibold text-[#2b1814]"
            >
              {dict.bookingSection.eventTypes.map((et, i) => (
                <option key={et} value={i}>
                  {et}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-2 rounded-xl bg-[#f3e7d5]/70 border border-[#e2d1bc] px-3 py-2 text-[12.5px] font-semibold text-[#3d1412] cursor-pointer">
            <input
              type="checkbox"
              checked={needProjector}
              onChange={(e) => onNeedProjectorChange(e.target.checked)}
              className="h-4 w-4 accent-[#6e1919]"
            />
            <span>
              {locale === "en"
                ? "Include projector, screen & catering"
                : "Пројектор, платно и домаћи кетеринг"}
            </span>
          </label>
        </>
      )}

      {activeTab === "tour" && (
        <>
          <div>
            <label className="block text-[12.5px] font-bold text-[#5e1515] mb-1">
              {dict.bookingSection.tourTypeLabel}
            </label>
            <select
              value={tourIdx}
              onChange={(e) => onTourIdxChange(Number(e.target.value))}
              className="input-lodge w-full rounded-xl px-3 py-2 text-[16px] sm:text-[14px] font-semibold text-[#2b1814]"
            >
              {dict.bookingSection.tourTypes.map((tt, i) => (
                <option key={tt} value={i}>
                  {tt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[12.5px] font-bold text-[#5e1515] mb-1">
              {locale === "en" ? "Bicycles needed" : "Број бицикала за закуп"}
            </label>
            <select
              value={bikeCount}
              onChange={(e) => onBikeCountChange(e.target.value)}
              className="input-lodge w-full rounded-xl px-3 py-2 text-[16px] sm:text-[14px] font-semibold text-[#2b1814]"
            >
              {["0 (само пешачка тура)", "2 бицикла", "4 бицикла", "6+ бицикала"].map(
                (b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                )
              )}
            </select>
          </div>
        </>
      )}

      <div>
        <label className="block text-[12.5px] font-bold text-[#5e1515] mb-1">
          {dict.bookingSection.guestsLabel}
        </label>
        <select
          value={guests}
          onChange={(e) => onGuestsChange(e.target.value)}
          className="input-lodge w-full rounded-xl px-3 py-2 text-[16px] sm:text-[14px] font-semibold text-[#2b1814]"
        >
          {(activeTab === "event"
            ? ["15–30", "30–60", "60–100"]
            : ["1", "2", "3", "4", "5–8"]
          ).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[12.5px] font-bold text-[#5e1515] mb-1">
          {dict.bookingSection.nameLabel}
        </label>
        <input
          type="text"
          required
          value={guestName}
          onChange={(e) => onGuestNameChange(e.target.value)}
          placeholder={dict.bookingSection.namePlaceholder}
          className="input-lodge w-full rounded-xl px-3 py-2 text-[16px] sm:text-[14px] text-[#2b1814]"
        />
      </div>

      <div>
        <label className="block text-[12.5px] font-bold text-[#5e1515] mb-1">
          {dict.bookingSection.contactInputLabel}
        </label>
        <input
          type="text"
          required
          value={guestContact}
          onChange={(e) => onGuestContactChange(e.target.value)}
          placeholder={dict.bookingSection.contactPlaceholder}
          className="input-lodge w-full rounded-xl px-3 py-2 text-[16px] sm:text-[14px] text-[#2b1814]"
        />
      </div>

      {activeTab === "stay" && (
        <div className="rounded-xl bg-[#f3e7d5] px-3.5 py-2 flex items-center justify-between text-[13px] font-bold text-[#5e1515] tabular-nums">
          <span>{nights}x · 0% провизије</span>
          <span ref={priceSpanRef}>
            {totalStayRsd.toLocaleString("sr-RS")} RSD
          </span>
        </div>
      )}

      <button
        type="submit"
        className="btn-burgundy-lodge w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-bold cursor-pointer"
      >
        <span>{dict.bookingSection.checkBtn}</span>
        <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
      </button>
    </div>
  );
}
