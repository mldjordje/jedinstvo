"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(DrawSVGPlugin, useGSAP);

export function AFrameCurtainPreloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const outerStrokeRef = useRef<SVGPathElement | null>(null);
  const innerStrokeRef = useRef<SVGPathElement | null>(null);
  const fillGroupRef = useRef<SVGGElement | null>(null);
  const altNumRef = useRef<HTMLSpanElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDone(true);
        return;
      }

      const altCounter = { val: 250 };
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setDone(true),
      });

      tl.fromTo(
        [outerStrokeRef.current, innerStrokeRef.current],
        { drawSVG: "0% 0%" },
        {
          drawSVG: "0% 100%",
          duration: 0.72,
          stagger: 0.12,
          ease: "power2.inOut",
        },
        0
      )
        .fromTo(
          fillGroupRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.32 },
          0.52
        )
        .to(
          altCounter,
          {
            val: 442,
            duration: 0.78,
            ease: "power2.out",
            onUpdate: () => {
              if (altNumRef.current) {
                altNumRef.current.textContent = `${Math.round(altCounter.val)} m n.v.`;
              }
            },
          },
          0.05
        )
        .to(
          badgeRef.current,
          { scale: 1.06, autoAlpha: 0, duration: 0.28, ease: "power2.in" },
          0.92
        )
        .fromTo(
          rootRef.current,
          { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 0.68,
            ease: "expo.inOut",
          },
          0.98
        );
    },
    { scope: rootRef }
  );

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#3b0d0d] text-[#faf3e8] pointer-events-none select-none"
    >
      <div
        ref={badgeRef}
        className="flex flex-col items-center text-center px-6"
      >
        <svg
          width="84"
          height="72"
          viewBox="0 0 123 102"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Architectural DrawSVG strokes */}
          <path
            ref={outerStrokeRef}
            d="M 12 92 L 36 48 L 36 10 L 44 10 L 44 33 L 61.5 4 L 111 92"
            stroke="#F0B25B"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={innerStrokeRef}
            d="M 41 92 L 61.5 56 L 82 92"
            stroke="#FAF3E8"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g ref={fillGroupRef} style={{ opacity: 0 }}>
            <path
              d="M44.5004 22.6497C46.4096 19.3283 48.3449 16.033 50.2541 12.7115C52.0064 9.6516 53.7587 6.56552 55.5371 3.50559C58.3093 -1.28044 64.6646 -1.3066 67.4368 3.50559C71.8305 11.09 76.1981 18.6745 80.5657 26.2589C87.5225 38.3155 94.5054 50.346 101.462 62.4026C106.065 70.3532 110.668 78.3038 115.245 86.2543C117.128 89.5497 116.029 93.5511 112.76 95.4603C109.648 97.291 105.542 96.2449 103.685 93.0542C98.533 84.1882 93.4069 75.3223 88.2809 66.4302C81.2718 54.3213 74.2889 42.2123 67.2799 30.1296C65.3707 26.8343 63.4877 23.5651 61.5 20.139C61.0293 20.9236 60.6108 21.6298 60.1924 22.3359C54.8309 31.6464 49.4695 40.9308 44.1081 50.2414C36.7068 63.0564 29.3316 75.8715 21.9302 88.6866C21.0933 90.1512 20.2564 91.6158 19.3933 93.0542C17.4842 96.2187 13.4304 97.291 10.3182 95.4864C7.07518 93.5772 5.89829 89.6281 7.78132 86.3851C13.012 77.2315 18.3211 68.1302 23.5779 58.9765C25.9055 54.949 28.2331 50.9475 30.5085 46.9199C30.77 46.4753 30.8223 45.8738 30.8223 45.3507C30.8484 33.7387 30.8484 22.1005 30.8484 10.4885C30.8484 7.66395 32.0776 5.54554 34.6145 4.26404C39.0082 2.06717 44.2389 5.25786 44.2912 10.2008C44.3435 13.993 44.2912 17.7852 44.2912 21.6036C44.2912 21.9436 44.2912 22.3097 44.2912 22.6497Z"
              fill="#F0B25B"
            />
            <path
              d="M61.4737 75.4008C60.0353 77.8592 58.7015 80.1868 57.3415 82.5145C55.3538 85.9405 53.3923 89.3666 51.4047 92.7927C49.5217 96.088 45.4941 97.291 42.3295 95.5388C38.9558 93.6557 37.7527 89.7589 39.6358 86.3328C41.3357 83.2206 43.1664 80.213 44.9187 77.1269C48.3971 71.0855 51.9016 65.0441 55.3538 59.0027C56.6877 56.6751 58.5968 55.289 61.2906 55.2105C64.0106 55.1582 66.0505 56.4397 67.4366 58.7935C72.6673 67.8687 77.9241 76.9438 83.1547 86.019C85.1685 89.5235 84.1224 93.4727 80.6963 95.4342C77.5056 97.291 73.478 96.088 71.4904 92.6881C68.2735 87.1436 65.0567 81.573 61.8398 76.0023Z"
              fill="#FAF3E8"
            />
          </g>
        </svg>

        <span className="mt-4 text-[11px] font-bold tracking-[0.22em] uppercase text-[#f0b25b]">
          ИРИШКИ ВЕНАЦ · ФРУШКА ГОРА
        </span>
        <span className="mt-1 text-[28px] font-extrabold tracking-[0.08em] text-[#faf3e8]">
          ЈЕДИНСТВО
        </span>
        <span
          ref={altNumRef}
          className="mt-2 rounded-full border border-[#f0b25b]/40 bg-[#faf3e8]/8 px-3.5 py-0.5 text-[12px] font-bold text-[#f0b25b] tabular-nums"
        >
          250 m n.v.
        </span>
      </div>
    </div>
  );
}
