import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { LodgeDictionary } from "@/data/jedinstvoTypes";
import {
  JEDINSTVO_EMAIL,
  JEDINSTVO_INSTAGRAM,
  JEDINSTVO_PHONE,
  JEDINSTVO_PHONE_HREF,
} from "@/data/jedinstvoContent";
import { JedinstvoLogo } from "@/components/brand/JedinstvoLogo";

export function LodgeFooter({ dict }: { dict: LodgeDictionary }) {
  const [newsletterDone, setNewsletterDone] = useState(false);

  return (
    <div className="pt-10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] bg-[#f3e7d5] border border-[#dfc9ae] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="font-editorial text-[22px] font-bold text-[#5e1515]">
              {dict.bookingSection.newsletterTitle}
            </h3>
            <p className="mt-1 text-[14.5px] text-[#5c433a] max-w-[540px]">
              {dict.bookingSection.newsletterBody}
            </p>
          </div>

          {newsletterDone ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e4e8dc] px-4 py-2.5 text-[14px] font-bold text-[#213d30]">
              <CheckCircle2 className="h-4 w-4" /> OK
            </span>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setNewsletterDone(true);
              }}
              className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto"
            >
              <input
                type="email"
                required
                placeholder={dict.bookingSection.newsletterPlaceholder}
                className="w-full min-w-0 sm:min-w-[250px] rounded-full border border-[#cfb89d] bg-[#faf3e8] px-4 py-2.5 text-[16px] sm:text-[14px] text-[#2b1814]"
              />
              <button
                type="submit"
                className="btn-burgundy-lodge rounded-full px-6 py-2.5 text-[14px] font-bold shrink-0 cursor-pointer"
              >
                {dict.bookingSection.newsletterBtn}
              </button>
            </form>
          )}
        </div>
      </div>

      <footer className="bg-[#521212] text-[#faf3e8] mt-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <JedinstvoLogo
            topLabel={dict.brandTop}
            mainLabel={dict.brandMain}
            subLabel={dict.brandSub}
            light
          />

          <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#f3e7d5]">
            <a
              href={JEDINSTVO_PHONE_HREF}
              className="hover:text-[#f0b25b] tabular-nums"
            >
              {JEDINSTVO_PHONE}
            </a>
            <a
              href={`mailto:${JEDINSTVO_EMAIL}`}
              className="hover:text-[#f0b25b]"
            >
              {JEDINSTVO_EMAIL}
            </a>
            <a
              href={JEDINSTVO_INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#f0b25b] font-semibold"
            >
              Instagram · @jedinstvo_pd ↗
            </a>
          </div>
        </div>
        <div className="border-t border-[#faf3e8]/12 py-4 text-center text-[12.5px] text-[#f3e7d5]/75 px-4">
          {dict.bookingSection.footerRights}
        </div>
      </footer>
    </div>
  );
}
