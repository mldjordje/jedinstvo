"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Check, Gift, ShoppingBag } from "lucide-react";
import type { LocaleKey } from "@/data/jedinstvoTypes";
import { JedinstvoLogo } from "@/components/brand/JedinstvoLogo";

gsap.registerPlugin(useGSAP);

const SHOP_ITEMS = [
  {
    nameSr: "Мед са Фрушке горе (450 г)",
    nameLat: "Med sa Fruške gore (450 g)",
    nameEn: "Fruška Gora Forest Honey (450g)",
    tag: "Домаћи производ",
    price: "890 РСД",
    image: "/media/concept/shop-med.webp",
  },
  {
    nameSr: "Биљни чај Фрушка гора (40 г)",
    nameLat: "Biljni čaj Fruška gora (40 g)",
    nameEn: "Mountain Herbal Tea Blend (40g)",
    tag: "Ручно брано",
    price: "590 РСД",
    image: "/media/concept/shop-caj.webp",
  },
  {
    nameSr: "Емајлирана планинарска шоља",
    nameLat: "Emajlirana planinarska šolja",
    nameEn: "Enamel Campfire Mug",
    tag: "Сувенир дома",
    price: "1.190 РСД",
    image: "/media/concept/shop-solja.webp",
  },
  {
    nameSr: "Дукс Јединство · Бордо колекција",
    nameLat: "Duks Jedinstvo · Bordo kolekcija",
    nameEn: "Jedinstvo Heavyweight Hoodie",
    tag: "Колекција 1978",
    price: "3.990 РСД",
    image: "/media/concept/shop-duks.webp",
  },
];

export function VouchersAndShopSection({ locale }: { locale: LocaleKey }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const voucherCardRef = useRef<HTMLDivElement | null>(null);
  const [recipient, setRecipient] = useState<string>("");
  const [voucherType, setVoucherType] = useState<"stay" | "dinner">("stay");
  const [voucherSaved, setVoucherSaved] = useState<boolean>(false);

  useGSAP(
    () => {
      const card = voucherCardRef.current;
      if (
        !card ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return;
      }

      const rxTo = gsap.quickTo(card, "rotationX", {
        duration: 0.38,
        ease: "power3.out",
      });
      const ryTo = gsap.quickTo(card, "rotationY", {
        duration: 0.38,
        ease: "power3.out",
      });

      const onMove = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        rxTo((0.5 - py) * 12);
        ryTo((px - 0.5) * 14);
        card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-alpha", "1");
      };

      const onLeave = () => {
        rxTo(0);
        ryTo(0);
        card.style.setProperty("--glare-alpha", "0");
      };

      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: sectionRef }
  );

  const switchVoucherTier = (tier: "stay" | "dinner") => {
    if (tier === voucherType) return;
    setVoucherType(tier);
    setVoucherSaved(false);
    if (
      voucherCardRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        voucherCardRef.current,
        { rotateX: -10, scale: 0.97 },
        {
          rotateX: 0,
          scale: 1,
          duration: 0.38,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    }
  };

  const voucherPrice = voucherType === "stay" ? "9.900 РСД" : "4.900 РСД";
  const voucherDesc =
    voucherType === "stay"
      ? locale === "en"
        ? "Overnight stay with mountain breakfast for 2 guests"
        : locale === "lat"
        ? "Prenoćište sa planinskim doručkom za 2 osobe"
        : "Преноћиште са планинским доручком за 2 особе"
      : locale === "en"
      ? "Fruška Gora dinner & local wine pairing for 2"
      : locale === "lat"
      ? "Večera u prirodi i fruškogorska vina za 2 osobe"
      : "Вечера у природи и фрушкогорска вина за 2 особе";

  return (
    <section
      id="poklon-vauceri"
      ref={sectionRef}
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-16 scroll-mt-24"
    >
      <div className="rounded-[28px] bg-[#f3e7d5] border border-[#dfc9ae] p-6 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2.5px] w-9 rounded-full bg-[#6e1919]" />
              <span className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#6e1919]">
                {locale === "en"
                  ? "GIFT VOUCHERS & LOCAL GOODS"
                  : locale === "lat"
                  ? "POKLON VAUČERI I PRODAVNICA JEDINSTVO"
                  : "ПОКЛОН ВАУЧЕРИ И ПРОДАВНИЦА ЈЕДИНСТВО"}
              </span>
            </div>
            <h2 className="font-editorial mt-3 text-[28px] sm:text-[36px] font-bold text-[#5e1515]">
              {locale === "en"
                ? "Gift a forest escape on Fruška Gora"
                : locale === "lat"
                ? "Poklon koji pokreće — boravak i ukusi Fruške gore"
                : "Поклон који покреће — боравак и укуси Фрушке горе"}
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 self-start rounded-full bg-[#faf3e8] border border-[#cfb89d] px-3.5 py-1.5 text-[12px] font-bold text-[#6e1919]">
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Дигитални ваучер одмах на имејл</span>
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div
            style={{ perspective: "950px" }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center rounded-[24px] bg-[#6e1919] text-[#faf3e8] p-6 sm:p-7 shadow-[0_20px_44px_-18px_rgba(110,25,25,0.45)]"
          >
            {/* 3D Embossed Physical Gift Voucher */}
            <div
              ref={voucherCardRef}
              className="tilt-glare-card relative overflow-hidden sm:col-span-7 rounded-2xl bg-[#faf3e8] text-[#2b1814] p-5 border-2 border-[#f0b25b] shadow-[0_18px_36px_-12px_rgba(20,8,6,0.5)] will-change-transform"
            >
              <div
                aria-hidden="true"
                className="tilt-glare-layer pointer-events-none absolute inset-0 z-20"
              />
              <div className="relative z-10 flex items-center justify-between">
                <JedinstvoLogo
                  topLabel="ПЛАНИНАРСКИ ДОМ"
                  mainLabel="ЈЕДИНСТВО"
                  subLabel="Фрушка гора"
                />
                <Gift className="h-5 w-5 text-[#6e1919]" aria-hidden="true" />
              </div>

              <div className="relative z-10 mt-5 pt-4 border-t border-[#e2d1bc]">
                <span className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#6e1919]">
                  ПОКЛОН ВАУЧЕР
                </span>
                <p className="font-editorial mt-1 text-[18px] font-bold text-[#2b1814] leading-snug">
                  {voucherDesc}
                </p>
                <p className="mt-2 text-[13px] text-[#5c433a]">
                  За:{" "}
                  <strong className="text-[#6e1919]">
                    {recipient.trim() || "Драгу особу / пријатеље"}
                  </strong>
                </p>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-[11.5px] text-[#7a6156]">
                    Важи 12 месеци
                  </span>
                  <span className="text-[16px] font-extrabold text-[#6e1919] tabular-nums">
                    {voucherPrice}
                  </span>
                </div>
              </div>
            </div>

            <div className="sm:col-span-5 space-y-3.5">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => switchVoucherTier("stay")}
                  className={`flex-1 rounded-xl py-2 px-2.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    voucherType === "stay"
                      ? "bg-[#f0b25b] text-[#2b1814]"
                      : "bg-[#faf3e8]/12 text-[#faf3e8]"
                  }`}
                >
                  Ноћење (9.900)
                </button>
                <button
                  type="button"
                  onClick={() => switchVoucherTier("dinner")}
                  className={`flex-1 rounded-xl py-2 px-2.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    voucherType === "dinner"
                      ? "bg-[#f0b25b] text-[#2b1814]"
                      : "bg-[#faf3e8]/12 text-[#faf3e8]"
                  }`}
                >
                  Вечера (4.900)
                </button>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#f3e7d5] mb-1">
                  Име примаоца на ваучеру
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => {
                    setRecipient(e.target.value);
                    setVoucherSaved(false);
                  }}
                  placeholder="нпр. Ана и Марко"
                  className="w-full rounded-xl bg-[#faf3e8] px-3 py-2 text-[16px] sm:text-[13.5px] font-semibold text-[#2b1814] placeholder:text-[#8b7367]"
                />
              </div>

              <button
                type="button"
                onClick={() => setVoucherSaved(true)}
                className="btn-amber-lodge w-full inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-bold cursor-pointer"
              >
                {voucherSaved ? (
                  <>
                    <Check className="h-4 w-4 stroke-[2.5]" />
                    <span>Ваучер додат у упит!</span>
                  </>
                ) : (
                  <span>Поручи поклон ваучер</span>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {SHOP_ITEMS.map((item) => {
              const title =
                locale === "en"
                  ? item.nameEn
                  : locale === "lat"
                  ? item.nameLat
                  : item.nameSr;
              return (
                <div
                  key={item.nameSr}
                  className="lodge-card-interactive card-photo-zoom specular-frame relative rounded-2xl bg-[#faf3e8] border border-[#e2d1bc] overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eadbc8] photo-frame">
                    <img
                      src={item.image}
                      alt={title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out"
                    />
                    <span className="absolute top-2 left-2 rounded-full bg-[#faf3e8]/92 px-2 py-0.5 text-[10.5px] font-bold text-[#6e1919]">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <h3 className="text-[13.5px] font-bold text-[#2b1814] leading-snug">
                      {title}
                    </h3>
                    <div className="mt-2.5 pt-2 border-t border-[#eadbc8] flex items-center justify-between">
                      <span className="text-[13.5px] font-extrabold text-[#6e1919] tabular-nums">
                        {item.price}
                      </span>
                      <span className="text-[11px] font-semibold text-[#6a5349]">
                        У дому & онлајн
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
