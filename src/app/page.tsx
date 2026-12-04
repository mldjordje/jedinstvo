"use client";

import React, { useState, useTransition } from "react";
import { DICTIONARIES } from "@/data/jedinstvoContent";
import type { LocaleKey, RoomCard } from "@/data/jedinstvoTypes";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { AFrameCurtainPreloader } from "@/components/motion/AFrameCurtainPreloader";
import { LodgeCursorBadge } from "@/components/motion/LodgeCursorBadge";
import { LodgeHeader } from "@/components/navigation/LodgeHeader";
import { HeroLodgeSection } from "@/components/sections/HeroLodgeSection";
import { StoryAndPillarsSection } from "@/components/sections/StoryAndPillarsSection";
import { RoomsAndDiningSection } from "@/components/sections/RoomsAndDiningSection";
import { TrailsBannerSection } from "@/components/sections/TrailsBannerSection";
import { TrailsAndBookingSection } from "@/components/sections/TrailsAndBookingSection";
import { DigitalOperationsShowcase } from "@/components/sections/DigitalOperationsShowcase";
import { VouchersAndShopSection } from "@/components/sections/VouchersAndShopSection";
import { LodgeFooter } from "@/components/sections/LodgeFooter";

export default function JedinstvoDemoPage() {
  const [locale, setLocale] = useState<LocaleKey>("cir");
  const [isPending, startTransition] = useTransition();
  const [selectedRoom, setSelectedRoom] = useState<RoomCard["id"]>("double");
  const [bookingTab, setBookingTab] = useState<
    "stay" | "table" | "event" | "tour"
  >("stay");

  const dict = DICTIONARIES[locale];

  const handleLocaleChange = (next: LocaleKey) => {
    if (next === locale) return;
    startTransition(() => {
      setLocale(next);
    });
  };

  const handleSelectRoomForBooking = (roomId: RoomCard["id"]) => {
    setSelectedRoom(roomId);
    setBookingTab("stay");
  };

  return (
    <SmoothScrollProvider>
      <AFrameCurtainPreloader />
      <LodgeCursorBadge />

      <div className="min-h-screen flex flex-col">
        <LodgeHeader
          locale={locale}
          onLocaleChange={handleLocaleChange}
          dict={dict}
        />

        <main
          data-swapping={isPending ? "true" : "false"}
          className="locale-swap-surface flex-1"
        >
          <HeroLodgeSection dict={dict} />
          <StoryAndPillarsSection dict={dict} />
          <RoomsAndDiningSection
            dict={dict}
            onSelectRoomForBooking={handleSelectRoomForBooking}
            onSelectTabForBooking={setBookingTab}
          />
          <TrailsBannerSection
            dict={dict}
            locale={locale}
            onBookTour={() => setBookingTab("tour")}
          />
          <TrailsAndBookingSection
            dict={dict}
            locale={locale}
            selectedRoom={selectedRoom}
            onSelectRoom={setSelectedRoom}
            activeTab={bookingTab}
            onSelectTab={setBookingTab}
          />
          <DigitalOperationsShowcase
            locale={locale}
            onJumpToBooking={setBookingTab}
          />
          <VouchersAndShopSection locale={locale} />
          <LodgeFooter dict={dict} />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
