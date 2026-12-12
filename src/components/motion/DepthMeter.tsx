"use client";

import React, { useEffect, useState } from "react";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

const DEPTH_MARKERS = [
  { label: "Surface", mm: "0.0", stop: 0 },
  { label: "Texture", mm: "0.6", stop: 0.25 },
  { label: "Dermis", mm: "1.8", stop: 0.52 },
  { label: "Return", mm: "2.0", stop: 0.92 },
];

export function DepthMeter() {
  const [progress, setProgress] = useState(0);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, window.scrollY / max));
        setProgress(pct);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const currentMm = (progress * 2).toFixed(1);

  return (
    <aside
      aria-label="Skin depth scroll indicator"
      className="pointer-events-none fixed right-2.5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 md:flex lg:right-5"
    >
      <div className="glass-card rounded-full px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-cocoa">
        {currentMm} mm
      </div>

      <div className="relative flex h-48 w-6 items-center justify-end pr-2">
        {/* Track */}
        <div className="relative h-full w-[2px] overflow-hidden rounded-full bg-cocoa/15">
          <div
            className="w-full rounded-full bg-gradient-to-b from-peach via-rose to-cocoa"
            style={{
              height: "100%",
              transformOrigin: "top",
              transform: `scaleY(${Math.max(0.06, progress)})`,
              transition: reducedMotion ? "none" : "transform 160ms linear",
            }}
          />
        </div>

        {/* Lens dot */}
        <div
          className="absolute right-[3px] h-2.5 w-2.5 rounded-full border border-cream bg-peach shadow-sm"
          style={{
            top: `calc(${progress * 100}% - 5px)`,
            transition: reducedMotion ? "none" : "top 160ms linear",
          }}
        />
      </div>

      <div className="flex flex-col items-end gap-0.5 text-[9px] uppercase tracking-[0.18em] text-cocoa-muted/85">
        {DEPTH_MARKERS.map((m) => (
          <span
            key={m.label}
            className={
              Math.abs(progress - m.stop) < 0.16
                ? "font-semibold text-cocoa"
                : "opacity-55"
            }
          >
            {m.mm} mm
          </span>
        ))}
      </div>
    </aside>
  );
}
