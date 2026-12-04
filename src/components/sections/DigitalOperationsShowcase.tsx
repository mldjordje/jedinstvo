"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BellRing,
  Bot,
  CalendarCheck2,
  CheckCircle2,
  LayoutDashboard,
  MailCheck,
  RefreshCw,
} from "lucide-react";
import type { LocaleKey } from "@/data/jedinstvoTypes";
import {
  AI_CONCIERGE_QA,
  AUTO_COMMUNICATION_STEPS,
  INITIAL_ADMIN_ROWS,
  type AdminRow,
} from "@/data/digitalOperationsData";

interface DigitalOperationsShowcaseProps {
  locale: LocaleKey;
  onJumpToBooking: (tab: "stay" | "table" | "event" | "tour") => void;
}

export function DigitalOperationsShowcase({
  locale,
  onJumpToBooking,
}: DigitalOperationsShowcaseProps) {
  const [panel, setPanel] = useState<0 | 1 | 2>(0);
  const [rows, setRows] = useState<AdminRow[]>(INITIAL_ADMIN_ROWS);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [qaIdx, setQaIdx] = useState<number>(0);

  const toggleRow = (id: string) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, confirmed: !r.confirmed } : r))
    );
  };

  const confirmedCount = rows.filter((r) => r.confirmed).length;

  return (
    <section
      id="sistem"
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-20 scroll-mt-24"
    >
      <div className="rounded-[30px] bg-[#241614] text-[#faf3e8] p-6 sm:p-10 lg:p-12 shadow-[0_26px_60px_-22px_rgba(36,22,20,0.55)] border border-[#4d322c]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f0b25b]/16 border border-[#f0b25b]/35 px-3.5 py-1 text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#f0b25b]">
              <span>
                {locale === "en"
                  ? "PHASE 1 & 2 INFRASTRUCTURE PREVIEW"
                  : "ПРЕГЛЕД ДИГИТАЛНОГ СИСТЕМА У ПОЗАДИНИ"}
              </span>
            </div>
            <h2 className="font-editorial mt-3.5 text-[28px] sm:text-[36px] font-bold text-[#faf3e8] leading-[1.15]">
              {locale === "en"
                ? "One simple control panel for rooms, tables, tours & guest AI"
                : locale === "lat"
                ? "Jedan jednostavan sistem za recepciju, kanale prodaje i 24/7 komunikaciju"
                : "Један једноставан систем за рецепцију, канале продаје и 24/7 комуникацију"}
            </h2>
          </div>

          {/* Sliding GPU Pill Tab Bar */}
          <div
            role="tablist"
            aria-label="Приказ модула система"
            className="relative grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-0 rounded-2xl bg-[#180e0c] border border-[#4d322c] p-1.5 shrink-0"
          >
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${panel * 100}%, 0, 0)`,
                transition: "transform 250ms var(--ease-out-ui)",
              }}
              className="hidden sm:block pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-12px)/3)] rounded-xl bg-[#f0b25b] shadow-sm"
            />
            {[
              {
                idx: 0 as const,
                icon: LayoutDashboard,
                label:
                  locale === "en"
                    ? "Admin & Channel Sync"
                    : locale === "lat"
                    ? "Admin panel recepcije"
                    : "Админ панел рецепције",
              },
              {
                idx: 1 as const,
                icon: MailCheck,
                label:
                  locale === "en"
                    ? "Auto Guest Emails"
                    : locale === "lat"
                    ? "Automatske poruke"
                    : "Аутоматске поруке",
              },
              {
                idx: 2 as const,
                icon: Bot,
                label:
                  locale === "en"
                    ? "24/7 AI Concierge"
                    : locale === "lat"
                    ? "24/7 AI Domaćin"
                    : "24/7 АИ Домаћин",
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = panel === tab.idx;
              return (
                <button
                  key={tab.idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPanel(tab.idx)}
                  className={`relative z-10 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#f0b25b] sm:bg-transparent text-[#2b1814]"
                      : "text-[#e5d5c3] hover:text-[#faf3e8]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 stroke-[2.1]" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {panel === 0 && (
          <div key="panel-0" className="panel-morph-enter mt-8 space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                { label: "Заузетост кревета", val: "24 / 30", sub: "Booking + Airbnb + Сајт" },
                { label: "Резервисани столови", val: "46 / 100", sub: "Сала и сунчана тераса" },
                { label: "Бицикли и туре", val: "6 / 10", sub: "Субота · Иришки венац" },
                { label: "Потврђено у табели", val: `${confirmedCount} / ${rows.length}`, sub: "Кликните ред за промену" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#311f1c] border border-[#523630] p-4"
                >
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#d8c3b0]">
                    {stat.label}
                  </span>
                  <div className="mt-1 text-[24px] font-extrabold text-[#f0b25b] tabular-nums">
                    {stat.val}
                  </div>
                  <span className="text-[12px] text-[#cbb6a4]">{stat.sub}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#faf3e8] text-[#2b1814] overflow-hidden border border-[#dfc9ae]">
              <div className="px-5 py-3.5 bg-[#f3e7d5] border-b border-[#dfc9ae] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[13.5px] font-bold text-[#5e1515]">
                  <CalendarCheck2 className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>Централни распоред за запослене (без техничког предзнања)</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e4e8dc] px-3 py-1 text-[12px] font-bold text-[#213d30]">
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Двосмерна синхронизација активна (0 дуплих резервација)
                </span>
              </div>

              <div className="divide-y divide-[#e6d6c3]">
                {rows.map((r) => (
                  <div
                    key={r.id}
                    className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#f5ead9]/60 transition-colors"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[14.5px] text-[#2b1814]">
                          {r.unit}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            r.channel === "Booking.com"
                              ? "bg-[#dbe7f6] text-[#174378]"
                              : r.channel === "Website · 0%"
                              ? "bg-[#e4e8dc] text-[#213d30]"
                              : "bg-[#f3e7d5] text-[#6e1919]"
                          }`}
                        >
                          {r.channel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13px] text-[#5c433a] tabular-nums">
                        {r.guest} · <strong>{r.dates}</strong>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleRow(r.id)}
                      className={`self-start sm:self-center inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12.5px] font-bold transition-colors cursor-pointer ${
                        r.confirmed
                          ? "bg-[#213d30] text-[#faf3e8]"
                          : "bg-[#f0b25b] text-[#3d1210] border border-[#6e1919]"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {r.confirmed
                          ? "Потврђено и закључано"
                          : "Потврди у 1 клик"}
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {panel === 1 && (
          <div
            key="panel-1"
            className="panel-morph-enter mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            <div className="lg:col-span-5 space-y-2.5">
              {AUTO_COMMUNICATION_STEPS.map((st, i) => {
                const selected = stepIdx === i;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => setStepIdx(i)}
                    className={`w-full text-left rounded-2xl p-4 border transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#6e1919] border-[#f0b25b]/60 text-[#faf3e8]"
                        : "bg-[#311f1c] border-[#4d322c] text-[#e5d5c3] hover:border-[#7d554c]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11.5px] font-bold text-[#f0b25b]">
                      <span>КОРАК {st.step}</span>
                      <span>{st.timing}</span>
                    </div>
                    <div className="mt-1 text-[15px] font-bold">{st.title}</div>
                  </button>
                );
              })}
            </div>

            <div
              key={stepIdx}
              className="panel-morph-enter lg:col-span-7 rounded-2xl bg-[#faf3e8] text-[#2b1814] p-6 sm:p-8 border border-[#dfc9ae] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#6e1919]">
                  <BellRing className="h-4 w-4" aria-hidden="true" />
                  <span>Аутоматски имејл и WhatsApp обавештење госту</span>
                </div>
                <h3 className="font-editorial mt-3 text-[21px] font-bold text-[#5e1515]">
                  {AUTO_COMMUNICATION_STEPS[stepIdx].subject}
                </h3>
                <p className="mt-4 rounded-2xl bg-[#f3e7d5] border border-[#e2d1bc] p-5 text-[15px] leading-[1.65] text-[#2b1814]">
                  {AUTO_COMMUNICATION_STEPS[stepIdx].preview}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#e2d1bc] flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-semibold text-[#5c433a]">
                <span>Шаље се са: office@jedinstvopd.com</span>
                <span className="text-[#213d30] font-bold">
                  ✓ Штеди ~2ч дневно рада на рецепцији
                </span>
              </div>
            </div>
          </div>
        )}

        {panel === 2 && (
          <div
            key="panel-2"
            className="panel-morph-enter mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-5 space-y-2.5">
              {AI_CONCIERGE_QA.map((item, idx) => {
                const selected = qaIdx === idx;
                return (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => setQaIdx(idx)}
                    className={`w-full text-left rounded-2xl p-4 border text-[14px] font-semibold leading-[1.45] transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#f0b25b] text-[#2b1814] border-[#f0b25b]"
                        : "bg-[#311f1c] text-[#ece0d1] border-[#4d322c] hover:border-[#7d554c]"
                    }`}
                  >
                    „{item.q}“
                  </button>
                );
              })}
            </div>

            <div
              key={qaIdx}
              className="panel-morph-enter lg:col-span-7 rounded-2xl bg-[#faf3e8] text-[#2b1814] p-6 sm:p-8 border border-[#dfc9ae] flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#e4e8dc] px-3 py-1 text-[12px] font-bold text-[#213d30]">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  <span>АИ Домаћин Јединства · Одговор на српском (ЋИР/LAT) и енглеском</span>
                </div>

                <p className="mt-4 text-[13.5px] font-semibold text-[#7a6156]">
                  Питање госта: „{AI_CONCIERGE_QA[qaIdx].q}“
                </p>

                <div className="mt-3 rounded-2xl bg-[#f3e7d5] border border-[#e2d1bc] p-5 text-[15.5px] leading-[1.65] text-[#2b1814]">
                  {AI_CONCIERGE_QA[qaIdx].a}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onJumpToBooking(AI_CONCIERGE_QA[qaIdx].tab);
                    document
                      .getElementById("rezervacije")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-burgundy-lodge inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-bold cursor-pointer"
                >
                  <span>{AI_CONCIERGE_QA[qaIdx].cta}</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                </button>
                <span className="text-[12px] font-semibold text-[#6a5349]">
                  Повезан са живим календаром и кућним редом
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
