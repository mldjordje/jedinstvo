"use client";

import React, { useState } from "react";
import { ArrowRight, Bike, Download, Footprints, Mountain } from "lucide-react";
import type { LocaleKey, LodgeDictionary } from "@/data/jedinstvoTypes";

interface TrailsBannerSectionProps {
  dict: LodgeDictionary;
  locale: LocaleKey;
  onBookTour: () => void;
}

const WAYPOINTS = [
  { km: "0.0 km", ele: 442, x: 40, y: 84, sr: "ПД Јединство", lat: "PD Jedinstvo", en: "Jedinstvo Lodge" },
  { km: "1.4 km", ele: 458, x: 145, y: 68, sr: "Иришки венац", lat: "Iriški venac", en: "Iriški Venac Pass" },
  { km: "3.1 km", ele: 482, x: 265, y: 40, sr: "Споменик Слобода", lat: "Spomenik Sloboda", en: "Sloboda Monument" },
  { km: "4.6 km", ele: 495, x: 385, y: 24, sr: "Видиковац Срем/НС", lat: "Vidikovac Srem/NS", en: "Novi Sad Viewpoint" },
  { km: "6.4 km", ele: 442, x: 500, y: 84, sr: "Повратак у дом", lat: "Povratak u dom", en: "Return to Lodge" },
];

export function TrailsBannerSection({
  dict,
  locale,
  onBookTour,
}: TrailsBannerSectionProps) {
  const [activeWp, setActiveWp] = useState<number>(3);
  const wp = WAYPOINTS[activeWp];
  const wpName = locale === "cir" ? wp.sr : locale === "lat" ? wp.lat : wp.en;

  return (
    <section
      id="staze"
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 scroll-mt-24 pt-6"
    >
      <div className="relative overflow-hidden rounded-[28px] bg-[#213d30] text-[#faf3e8] shadow-[0_24px_54px_-20px_rgba(24,45,35,0.52)]">
        <img
          src="/media/dji_fly_20250916_153656_0212_1758030220318_photo-1-1-scaled.webp"
          alt="Панорама шума Фрушке горе и Планинарског дома Јединство из ваздуха"
          className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#182e24]/96 via-[#213d30]/90 to-[#1b3328]/82"
        />

        <div className="relative z-10 p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#faf3e8]/14 border border-[#faf3e8]/25">
                <Footprints className="h-7 w-7 text-[#f0b25b]" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-editorial text-[26px] sm:text-[34px] font-bold text-[#faf3e8]">
                  {dict.trailsBanner.heading}
                </h2>
                <p className="mt-1.5 max-w-[620px] text-[15px] leading-[1.6] text-[#e7efe9]">
                  {dict.trailsBanner.body}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onBookTour();
                document
                  .getElementById("rezervacije")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-amber-lodge self-start lg:self-center shrink-0 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14.5px] font-bold cursor-pointer"
            >
              <Bike className="h-4.5 w-4.5 stroke-[2.2]" aria-hidden="true" />
              <span>
                {locale === "cir"
                  ? "Закажи туру или бицикл"
                  : locale === "lat"
                  ? "Zakaži turu ili bicikl"
                  : "Book guided hike or bike"}
              </span>
              <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Topographic Elevation Profile */}
          <div className="mt-8 rounded-2xl bg-[#15281f]/82 border border-[#faf3e8]/18 p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#faf3e8]/14">
              <div className="flex items-center gap-2.5">
                <Mountain className="h-4.5 w-4.5 text-[#f0b25b]" aria-hidden="true" />
                <span className="text-[13px] font-bold tracking-[0.08em] uppercase text-[#f0b25b]">
                  {locale === "cir"
                    ? "Интерактивни висински профил стазе"
                    : locale === "lat"
                    ? "Interaktivni visinski profil staze"
                    : "Interactive Trail Elevation Profile"}
                </span>
              </div>

              <div className="inline-flex items-center gap-3 rounded-full bg-[#faf3e8]/12 px-3.5 py-1 text-[13px] font-bold text-[#faf3e8] tabular-nums">
                <span className="text-[#f0b25b]">{wpName}</span>
                <span>·</span>
                <span>{wp.km}</span>
                <span>·</span>
                <span>{wp.ele} m n.v.</span>
              </div>
            </div>

            <div className="mt-4">
              <svg
                viewBox="0 0 540 112"
                className="w-full h-[96px] sm:h-[112px] overflow-visible"
                role="img"
                aria-label="Visinski profil kružne staze Fruška gora"
              >
                <defs>
                  <linearGradient id="eleFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F0B25B" stopOpacity="0.36" />
                    <stop offset="100%" stopColor="#F0B25B" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Area under curve */}
                <path
                  d="M 40 84 C 95 80, 115 72, 145 68 C 195 60, 225 46, 265 40 C 315 32, 345 24, 385 24 C 435 24, 465 68, 500 84 L 500 102 L 40 102 Z"
                  fill="url(#eleFill)"
                />

                {/* Ridge path */}
                <path
                  d="M 40 84 C 95 80, 115 72, 145 68 C 195 60, 225 46, 265 40 C 315 32, 345 24, 385 24 C 435 24, 465 68, 500 84"
                  fill="none"
                  stroke="#F0B25B"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />

                {/* Interactive checkpoints */}
                {WAYPOINTS.map((pt, idx) => {
                  const selected = idx === activeWp;
                  return (
                    <g
                      key={pt.km}
                      onClick={() => setActiveWp(idx)}
                      onMouseEnter={() => setActiveWp(idx)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={selected ? 9 : 5.5}
                        fill={selected ? "#F0B25B" : "#182E24"}
                        stroke="#FAF3E8"
                        strokeWidth={selected ? 2.5 : 1.8}
                        style={{ transition: "all 180ms ease-out" }}
                      />
                      <text
                        x={pt.x}
                        y={108}
                        textAnchor="middle"
                        fill={selected ? "#F0B25B" : "#CFE0D5"}
                        fontSize="10"
                        fontWeight="700"
                      >
                        {pt.km}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-2 flex flex-wrap gap-2">
                {WAYPOINTS.map((pt, idx) => {
                  const label =
                    locale === "cir" ? pt.sr : locale === "lat" ? pt.lat : pt.en;
                  const selected = idx === activeWp;
                  return (
                    <button
                      key={pt.km}
                      type="button"
                      onClick={() => setActiveWp(idx)}
                      className={`rounded-full px-3 py-1 text-[12px] font-bold transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#f0b25b] text-[#3d1210]"
                          : "bg-[#faf3e8]/10 text-[#dce8e0] hover:bg-[#faf3e8]/20"
                      }`}
                    >
                      {idx + 1}. {label} ({pt.ele}m)
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Downloadable GPX Routes */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {dict.trailsBanner.routes.map((route) => (
              <div
                key={route.id}
                className="rounded-2xl bg-[#162920]/80 backdrop-blur-sm border border-[#faf3e8]/18 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold text-[#f0b25b]">
                    <span className="rounded-full bg-[#faf3e8]/10 px-2.5 py-0.5 tabular-nums">
                      {route.distance}
                    </span>
                    <span className="rounded-full bg-[#faf3e8]/10 px-2.5 py-0.5 tabular-nums">
                      {route.duration}
                    </span>
                    <span className="rounded-full bg-[#faf3e8]/10 px-2.5 py-0.5 tabular-nums">
                      {route.elevation}
                    </span>
                    <span className="text-[#d6e4da] font-medium">
                      · {route.difficulty}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[17px] font-bold text-[#faf3e8]">
                    {route.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#d6e4da]">
                    {route.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <a
                    href={route.gpxUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-[#faf3e8] px-4 py-2 text-[13px] font-bold text-[#213d30] transition-colors hover:bg-[#f0b25b] hover:text-[#3d1210]"
                  >
                    <Download className="h-3.5 w-3.5 stroke-[2.3]" aria-hidden="true" />
                    <span>{dict.trailsBanner.downloadGpx}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
