"use client";

import React from "react";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import type { LodgeDictionary } from "@/data/jedinstvoTypes";
import {
  JEDINSTVO_EMAIL,
  JEDINSTVO_MAPS,
  JEDINSTVO_PHONE,
  JEDINSTVO_PHONE_HREF,
} from "@/data/jedinstvoContent";

interface LodgeContactMapCardProps {
  dict: LodgeDictionary;
}

export function LodgeContactMapCard({ dict }: LodgeContactMapCardProps) {
  return (
    <div className="lodge-card rounded-[24px] p-6">
      <h3 className="font-editorial text-[22px] font-bold text-[#5e1515]">
        {dict.bookingSection.contactHeading}
      </h3>

      <div className="mt-4 space-y-3 text-[14.5px]">
        <a
          href={JEDINSTVO_PHONE_HREF}
          className="flex items-center gap-3 text-[#2b1814] font-semibold hover:text-[#6e1919]"
        >
          <Phone className="h-4.5 w-4.5 text-[#6e1919] shrink-0" />
          <span className="tabular-nums">{JEDINSTVO_PHONE} (WhatsApp)</span>
        </a>
        <a
          href={`mailto:${JEDINSTVO_EMAIL}`}
          className="flex items-center gap-3 text-[#2b1814] font-semibold hover:text-[#6e1919]"
        >
          <Mail className="h-4.5 w-4.5 text-[#6e1919] shrink-0" />
          <span>{JEDINSTVO_EMAIL}</span>
        </a>
        <div className="flex items-start gap-3 text-[#4a342c]">
          <MapPin className="h-4.5 w-4.5 text-[#6e1919] shrink-0 mt-0.5" />
          <span>Заселак Јулиска 3, 22406 Ириг (Иришки венац)</span>
        </div>
      </div>

      <div className="mt-5 specular-frame relative overflow-hidden rounded-[18px] photo-frame aspect-[16/11] bg-[#558b7e]">
        <img
          src="/media/521665789_17880167055356694_1177089481058682300_n-e1769097643225.webp"
          alt="Илустрована мапа Иришког венца и Планинарског дома Јединство"
          className="h-full w-full object-cover"
        />
        <a
          href={JEDINSTVO_MAPS}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#faf3e8]/95 px-3.5 py-1.5 text-[12.5px] font-bold text-[#2b1814] shadow-sm hover:bg-[#f0b25b]"
        >
          <span>{dict.bookingSection.openMaps}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-5 pt-4 border-t border-[#e2d1bc]">
        <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#6e1919]">
          {dict.bookingSection.directionsHeading}
        </h4>
        <dl className="mt-2.5 space-y-2">
          {dict.bookingSection.directions.map((d) => (
            <div
              key={d.from}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 rounded-xl bg-[#f3e7d5]/70 px-3 py-2 text-[13px]"
            >
              <dt className="font-bold text-[#3d1412] shrink-0">{d.from}</dt>
              <dd className="text-[#5c433a] sm:text-right">{d.info}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
