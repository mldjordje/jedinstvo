"use client";

import React, { useState } from "react";
import {
  BedDouble,
  Bike,
  CalendarDays,
  CheckCircle2,
  RefreshCw,
  UtensilsCrossed,
} from "lucide-react";
import type { LocaleKey, LodgeDictionary, RoomCard } from "@/data/jedinstvoTypes";
import { BookingTabFields, type BookingTab } from "@/components/sections/BookingTabFields";
import { LodgeContactMapCard } from "@/components/sections/LodgeContactMapCard";

interface TrailsAndBookingSectionProps {
  dict: LodgeDictionary;
  locale: LocaleKey;
  selectedRoom: RoomCard["id"];
  onSelectRoom: (room: RoomCard["id"]) => void;
  activeTab: BookingTab;
  onSelectTab: (tab: BookingTab) => void;
}

const MARCH_2027_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const BUSY_DAYS = new Set([6, 7, 13, 27]);
const TAB_ORDER: BookingTab[] = ["stay", "table", "event", "tour"];

export function TrailsAndBookingSection({
  dict,
  locale,
  selectedRoom,
  onSelectRoom,
  activeTab,
  onSelectTab,
}: TrailsAndBookingSectionProps) {
  const [startDay, setStartDay] = useState<number>(17);
  const [endDay, setEndDay] = useState<number>(19);
  const [pickingEnd, setPickingEnd] = useState<boolean>(false);
  const [guests, setGuests] = useState<string>("2");
  const [withPet, setWithPet] = useState<boolean>(false);
  const [diningZone, setDiningZone] = useState<"indoor" | "terrace" | "firepit">("indoor");
  const [tableTime, setTableTime] = useState<string>("14:00");
  const [eventIdx, setEventIdx] = useState<number>(0);
  const [needProjector, setNeedProjector] = useState<boolean>(true);
  const [tourIdx, setTourIdx] = useState<number>(0);
  const [bikeCount, setBikeCount] = useState<string>("2 бицикла");
  const [guestName, setGuestName] = useState<string>("");
  const [guestContact, setGuestContact] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleDayClick = (day: number) => {
    if (BUSY_DAYS.has(day)) return;
    if (activeTab !== "stay") {
      setStartDay(day);
      setEndDay(day);
      setPickingEnd(false);
      return;
    }
    if (!pickingEnd || day <= startDay) {
      setStartDay(day);
      setEndDay(Math.min(31, day + 1));
      setPickingEnd(true);
    } else {
      setEndDay(day);
      setPickingEnd(false);
    }
  };

  const nights = Math.max(1, endDay - startDay);
  const roomObj =
    dict.roomsSection.rooms.find((r) => r.id === selectedRoom) ??
    dict.roomsSection.rooms[0];
  const totalStayRsd = nights * roomObj.priceRsd;
  const tabIndex = Math.max(0, TAB_ORDER.indexOf(activeTab));

  return (
    <section
      id="rezervacije"
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-16 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[2.5px] w-9 rounded-full bg-[#6e1919]" />
            <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#6e1919]">
              {dict.bookingSection.eyebrow}
            </span>
          </div>
          <h2 className="font-editorial mt-3 text-[32px] sm:text-[40px] font-bold text-[#5e1515]">
            {dict.bookingSection.heading}
          </h2>
          <p className="mt-2 max-w-[640px] text-[15px] leading-[1.6] text-[#5c433a]">
            {dict.bookingSection.subheading}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full bg-[#e4e8dc] border border-[#c3ceb6] px-4 py-2 text-[12.5px] font-bold text-[#213d30]">
          <RefreshCw className="h-3.5 w-3.5 text-[#2b7a4b]" aria-hidden="true" />
          <span>{dict.bookingSection.syncBadge}</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 lodge-card rounded-[26px] overflow-hidden">
          <div
            role="tablist"
            aria-label="Tip rezervacije"
            className="relative grid grid-cols-2 sm:grid-cols-4 bg-[#efe1cc] border-b border-[#dfc9ae] p-1.5 gap-1.5 sm:gap-0"
          >
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${tabIndex * 100}%, 0, 0)`,
                transition: "transform 240ms var(--ease-out-ui)",
              }}
              className="hidden sm:block pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-12px)/4)] rounded-2xl bg-[#6e1919] shadow-sm"
            />
            {(
              [
                { id: "stay", label: dict.bookingSection.tabs.stay, icon: BedDouble },
                { id: "table", label: dict.bookingSection.tabs.table, icon: UtensilsCrossed },
                { id: "event", label: dict.bookingSection.tabs.event, icon: CalendarDays },
                { id: "tour", label: dict.bookingSection.tabs.tour, icon: Bike },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onSelectTab(t.id);
                    setSubmitted(false);
                  }}
                  className={`relative z-10 flex items-center justify-center gap-2 rounded-2xl px-3 py-2.5 text-[13.5px] font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#6e1919] sm:bg-transparent text-[#faf3e8]"
                      : "text-[#4a3128] hover:text-[#6e1919]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 stroke-[2]" aria-hidden="true" />
                  <span className="truncate">{t.label}</span>
                </button>
              );
            })}
          </div>

          {submitted ? (
            <div className="p-8 sm:p-10 text-center space-y-4">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#e4e8dc] text-[#213d30]">
                <CheckCircle2 className="h-8 w-8 stroke-[2.2]" />
              </div>
              <h3 className="font-editorial text-[24px] font-bold text-[#5e1515]">
                {dict.bookingSection.confirmedTitle}
              </h3>
              <p className="mx-auto max-w-[480px] text-[14.5px] leading-[1.6] text-[#4a342c]">
                {dict.bookingSection.confirmedBody}
              </p>
              <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-[#f3e7d5] border border-[#dfc9ae] px-5 py-3 text-[13.5px] font-bold text-[#3d1412] tabular-nums">
                <span>
                  {activeTab === "stay"
                    ? `${startDay}. – ${endDay}. ${dict.bookingSection.calendarMonth} (${nights}x)`
                    : `${startDay}. ${dict.bookingSection.calendarMonth}`}
                </span>
                <span>·</span>
                <span>
                  {activeTab === "stay"
                    ? `${roomObj.name} · ${totalStayRsd.toLocaleString("sr-RS")} RSD`
                    : `${guests}`}
                </span>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 rounded-full border border-[#6e1919] px-5 py-2 text-[13.5px] font-bold text-[#6e1919] hover:bg-[#6e1919] hover:text-[#faf3e8] transition-colors cursor-pointer"
                >
                  {dict.bookingSection.resetBtn}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6"
            >
              <div className="md:col-span-7 rounded-2xl bg-[#faf3e8] border border-[#e2d1bc] p-4 sm:p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#eadbc8]">
                    <span className="font-editorial text-[17px] font-bold text-[#5e1515]">
                      {dict.bookingSection.calendarMonth}
                    </span>
                    <span className="rounded-full bg-[#f3e7d5] px-2.5 py-0.5 text-[12px] font-bold text-[#6e1919] tabular-nums">
                      {activeTab === "stay"
                        ? `${startDay}.03 – ${endDay}.03`
                        : `${startDay}.03.2027`}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-7 text-center text-[11px] font-bold text-[#7a6156]">
                    {dict.bookingSection.weekdays.map((wd) => (
                      <span key={wd} className="py-1">
                        {wd}
                      </span>
                    ))}
                  </div>

                  <div className="mt-1 grid grid-cols-7 gap-1 text-center">
                    {MARCH_2027_DAYS.map((day) => {
                      const busy = BUSY_DAYS.has(day);
                      const inRange =
                        activeTab === "stay"
                          ? day >= startDay && day <= endDay
                          : day === startDay;
                      return (
                        <button
                          key={day}
                          type="button"
                          disabled={busy}
                          onClick={() => handleDayClick(day)}
                          className={`h-9 rounded-lg text-[13px] font-bold tabular-nums transition-colors ${
                            busy
                              ? "text-[#b09c8d] line-through cursor-not-allowed bg-[#efe4d4]"
                              : inRange
                              ? "bg-[#6e1919] text-[#faf3e8] cursor-pointer shadow-xs"
                              : "text-[#2b1814] hover:bg-[#efe1cc] cursor-pointer"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#eadbc8] flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#5c433a]">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#6e1919]" />
                    {locale === "en" ? "Selected" : "Изабрано"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#efe4d4] border border-[#cfb89d]" />
                    {locale === "en"
                      ? "Synced busy (Booking / Airbnb)"
                      : "Заузето (Booking / Airbnb синхр.)"}
                  </span>
                </div>
              </div>

              <BookingTabFields
                dict={dict}
                locale={locale}
                activeTab={activeTab}
                selectedRoom={selectedRoom}
                onSelectRoom={onSelectRoom}
                withPet={withPet}
                onWithPetChange={setWithPet}
                diningZone={diningZone}
                onDiningZoneChange={setDiningZone}
                tableTime={tableTime}
                onTableTimeChange={setTableTime}
                eventIdx={eventIdx}
                onEventIdxChange={setEventIdx}
                needProjector={needProjector}
                onNeedProjectorChange={setNeedProjector}
                tourIdx={tourIdx}
                onTourIdxChange={setTourIdx}
                bikeCount={bikeCount}
                onBikeCountChange={setBikeCount}
                guests={guests}
                onGuestsChange={setGuests}
                guestName={guestName}
                onGuestNameChange={setGuestName}
                guestContact={guestContact}
                onGuestContactChange={setGuestContact}
                nights={nights}
                totalStayRsd={totalStayRsd}
              />
            </form>
          )}
        </div>

        <div className="lg:col-span-5">
          <LodgeContactMapCard dict={dict} />
        </div>
      </div>
    </section>
  );
}
