"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import type { LocaleKey } from "@/data/jedinstvoTypes";
import { JedinstvoLogo } from "@/components/brand/JedinstvoLogo";
import { DigitalOperationsShowcase } from "@/components/sections/DigitalOperationsShowcase";

export default function JedinstvoAdminDemoPage() {
  const [locale, setLocale] = useState<LocaleKey>("cir");

  return (
    <div className="min-h-screen bg-[#faf3e8] text-[#2b1814] pb-20">
      {/* Top Reception Admin Bar */}
      <header className="sticky top-0 z-40 bg-[#faf3e8]/95 backdrop-blur-md border-b border-[#e2d1bc]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <JedinstvoLogo
              topLabel="ИНТЕРНИ СИСТЕМ"
              mainLabel="ЈЕДИНСТВО"
              subLabel="Рецепција · Faza 1 & 2"
            />
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#e4e8dc] border border-[#c3ceb6] px-3 py-1 text-[12px] font-bold text-[#213d30]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Синхронизовано: Сајт · Booking.com · Airbnb
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:inline-flex rounded-full border border-[#d8c3aa] bg-[#f3e7d5] p-0.5 text-[11.5px] font-bold">
              {(["cir", "lat", "en"] as const).map((lk) => (
                <button
                  key={lk}
                  type="button"
                  onClick={() => setLocale(lk)}
                  className={`rounded-full px-2.5 py-1 cursor-pointer ${
                    locale === lk
                      ? "bg-[#6e1919] text-[#faf3e8]"
                      : "text-[#5c433a]"
                  }`}
                >
                  {lk === "cir" ? "ЋИР" : lk.toUpperCase()}
                </button>
              ))}
            </div>

            <Link
              href="/"
              className="btn-amber-lodge inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-bold"
            >
              <ArrowLeft className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              <span>Назад на јавни сајт</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Interactive Reception Admin, Auto-Emails & 24/7 AI Module */}
      <div className="-mt-8">
        <DigitalOperationsShowcase
          locale={locale}
          onJumpToBooking={(tab) => {
            window.location.href = `/#rezervacije`;
            void tab;
          }}
        />
      </div>

      {/* Phase 2 CRM, Reviews & Occupancy Analytics Preview */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-12">
        <div className="lodge-card rounded-[28px] p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#6e1919]">
                ФАЗА 2 · CRM БАЗА ГОСТИЈУ И АНАЛИТИКА ПОПУЊЕНОСТИ
              </span>
              <h2 className="font-editorial mt-2 text-[26px] sm:text-[34px] font-bold text-[#5e1515]">
                Преглед прихода без провизије, повратних гостију и рецензија
              </h2>
            </div>
            <Link
              href="/#rezervacije"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#6e1919] hover:underline"
            >
              <span>Отвори јавну форму резервација</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-[#faf3e8] border border-[#e2d1bc] p-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e4e8dc] text-[#213d30]">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-3 text-[28px] font-extrabold text-[#6e1919] tabular-nums">
                64% директно
              </div>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-[#5c433a]">
                Удео директних резервација преко сајта са 0% OTA провизије у односу на Booking.com и Airbnb.
              </p>
            </div>

            <div className="rounded-2xl bg-[#faf3e8] border border-[#e2d1bc] p-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3e7d5] text-[#6e1919]">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-3 text-[28px] font-extrabold text-[#6e1919] tabular-nums">
                412 контаката
              </div>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-[#5c433a]">
                Сегментирана CRM база (породице, планинарска друштва, тим билдинг клијенти) за сезонски newsletter.
              </p>
            </div>

            <div className="rounded-2xl bg-[#faf3e8] border border-[#e2d1bc] p-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e4e8dc] text-[#213d30]">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-3 text-[28px] font-extrabold text-[#6e1919] tabular-nums">
                4.9 ★ Google
              </div>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-[#5c433a]">
                Аутоматски захтев за рецензију и код за повратни боравак дан након одјаве госта.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-[#f3e7d5] border border-[#dfc9ae] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[13px] font-semibold text-[#3d1412]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#213d30]" aria-hidden="true" />
              100% власништво Планинарског дома „Јединство“ над кодом, доменом и базом гостију
            </span>
            <span className="text-[#6e1919] font-bold">Обука запослених укључена</span>
          </div>
        </div>
      </section>
    </div>
  );
}
