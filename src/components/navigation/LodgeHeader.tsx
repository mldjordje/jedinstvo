"use client";

import React, { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import type { LocaleKey, LodgeDictionary } from "@/data/jedinstvoTypes";
import { JEDINSTVO_PHONE, JEDINSTVO_PHONE_HREF } from "@/data/jedinstvoContent";
import { JedinstvoLogo } from "@/components/brand/JedinstvoLogo";

interface LodgeHeaderProps {
  locale: LocaleKey;
  onLocaleChange: (next: LocaleKey) => void;
  dict: LodgeDictionary;
}

const LOCALE_OPTIONS: { key: LocaleKey; label: string }[] = [
  { key: "cir", label: "ЋИР" },
  { key: "lat", label: "LAT" },
  { key: "en", label: "EN" },
];

export function LodgeHeader({
  locale,
  onLocaleChange,
  dict,
}: LodgeHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("pocetna");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setScrollPct(Math.min(1, Math.max(0, y / max)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = dict.nav.map((n) => n.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [dict.nav]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const activeLocaleIdx = Math.max(
    0,
    LOCALE_OPTIONS.findIndex((o) => o.key === locale)
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#faf3e8]/95 backdrop-blur-md border-b border-[#e2d1bc] shadow-[0_8px_26px_-18px_rgba(43,24,20,0.28)]"
          : "bg-[#faf3e8]"
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[82px] items-center justify-between gap-4">
          <a
            href="#pocetna"
            onClick={() => setActiveId("pocetna")}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6e1919] rounded-lg"
          >
            <JedinstvoLogo
              topLabel={dict.brandTop}
              mainLabel={dict.brandMain}
              subLabel={dict.brandSub}
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Glavna navigacija"
            className="hidden xl:flex items-center gap-6"
          >
            {dict.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={`relative py-1.5 text-[14.5px] font-semibold transition-colors duration-150 ${
                    isActive
                      ? "text-[#6e1919]"
                      : "text-[#2b1814] hover:text-[#6e1919]"
                  }`}
                >
                  {item.label}
                  <span
                    style={{
                      transform: `scaleX(${isActive ? 1 : 0})`,
                      transition: "transform 220ms var(--ease-out-ui)",
                    }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#6e1919] origin-left"
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Sliding ЋИР | LAT | EN Pill + Amber Phone CTA */}
          <div className="hidden md:flex items-center gap-4">
            <div
              role="group"
              aria-label="Izbor jezika i pisma"
              className="relative grid grid-cols-3 items-center rounded-full border border-[#d8c3aa] bg-[#f3e7d5] p-0.5 w-[136px]"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${activeLocaleIdx * 100}%, 0, 0)`,
                  transition: "transform 220ms var(--ease-out-ui)",
                }}
                className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-full bg-[#6e1919] shadow-xs"
              />
              {LOCALE_OPTIONS.map((opt) => {
                const selected = locale === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => onLocaleChange(opt.key)}
                    aria-pressed={selected}
                    className={`relative z-10 py-1 text-[12px] font-bold tracking-[0.04em] rounded-full transition-colors duration-150 cursor-pointer text-center ${
                      selected
                        ? "text-[#faf3e8]"
                        : "text-[#4a3128] hover:text-[#6e1919]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <a
              href={JEDINSTVO_PHONE_HREF}
              className="btn-amber-lodge inline-flex items-center gap-2 rounded-full pl-3.5 pr-4 py-2 text-[14px] font-bold tracking-[0.01em]"
            >
              <Phone className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              <span className="tabular-nums">{JEDINSTVO_PHONE}</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <div
              role="group"
              aria-label="Jezik"
              className="relative grid grid-cols-3 items-center rounded-full border border-[#d8c3aa] bg-[#f3e7d5] p-0.5 w-[114px]"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${activeLocaleIdx * 100}%, 0, 0)`,
                  transition: "transform 220ms var(--ease-out-ui)",
                }}
                className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-full bg-[#6e1919]"
              />
              {LOCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => onLocaleChange(opt.key)}
                  aria-pressed={locale === opt.key}
                  className={`relative z-10 py-1 text-[11px] font-bold rounded-full text-center ${
                    locale === opt.key ? "text-[#faf3e8]" : "text-[#4a3128]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Zatvori meni" : "Otvori meni"}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cfb89d] bg-[#f3e7d5] text-[#6e1919]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 stroke-[2.2]" />
              ) : (
                <Menu className="h-5 w-5 stroke-[2.2]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Fruška Gora Ridge Scroll Filament */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          style={{ transform: `scaleX(${scrollPct})` }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#6e1919] via-[#f0b25b] to-[#213d30]"
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#e2d1bc] bg-[#faf3e8] px-4 pt-3 pb-6 shadow-xl overscroll-contain">
          <nav className="flex flex-col gap-1">
            {dict.nav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveId(item.id);
                  setMobileOpen(false);
                }}
                className="rounded-xl px-3.5 py-2.5 text-[16px] font-semibold text-[#2b1814] hover:bg-[#f3e7d5] hover:text-[#6e1919]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#e2d1bc]">
            <a
              href={JEDINSTVO_PHONE_HREF}
              className="btn-amber-lodge flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[15px] font-bold"
            >
              <Phone className="h-4 w-4 stroke-[2.2]" />
              <span className="tabular-nums">{JEDINSTVO_PHONE}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
