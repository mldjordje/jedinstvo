"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function LodgeCursorBadge() {
  const pillRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState<boolean>(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !pillRef.current) return;
    const el = pillRef.current;

    const xTo = gsap.quickTo(el, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.28, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX + 14);
      yTo(e.clientY + 14);
      const rawTarget = e.target as HTMLElement | null;
      if (rawTarget?.closest?.("button, input, select, label")) {
        setLabel((prev) => (prev === "" ? prev : ""));
        return;
      }
      const target = rawTarget?.closest?.(
        "[data-cursor-pill]"
      ) as HTMLElement | null;
      const next = target?.getAttribute("data-cursor-pill") || "";
      setLabel((prev) => (prev === next ? prev : next));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  const visible = Boolean(label);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      style={{
        opacity: visible ? 1 : 0,
        transform: `scale(${visible ? 1 : 0.92})`,
        transition:
          "opacity 160ms var(--ease-out-ui), transform 160ms var(--ease-out-ui)",
      }}
      className="fixed top-0 left-0 z-[80] pointer-events-none rounded-full bg-[#6e1919]/95 text-[#faf3e8] border border-[#f0b25b]/55 px-3.5 py-1.5 text-[12px] font-bold tracking-[0.02em] shadow-lg"
    >
      {label}
    </div>
  );
}
