"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

export function LensCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }

    const pointerQuery = window.matchMedia("(pointer: fine)");
    const updateEnabled = () => setEnabled(pointerQuery.matches && window.innerWidth >= 1024);
    updateEnabled();
    pointerQuery.addEventListener("change", updateEnabled);
    window.addEventListener("resize", updateEnabled);

    return () => {
      pointerQuery.removeEventListener("change", updateEnabled);
      window.removeEventListener("resize", updateEnabled);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;
    const el = cursorRef.current;
    if (!el) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let currentScale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = mouseX;
        currentY = mouseY;
        el.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const expands = Boolean(
        target?.closest('[data-cursor="expand"], a, button, img')
      );
      targetScale = expands ? 1.4 : 1;
    };

    const handleLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    const loop = () => {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;
      currentScale += (targetScale - currentScale) * 0.12;
      el.style.transform = `translate3d(${currentX - 30}px, ${currentY - 30}px, 0) scale(${currentScale})`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] h-[60px] w-[60px] rounded-full border border-white/55 opacity-0 transition-opacity duration-500"
      style={{
        backdropFilter: "blur(6px) brightness(1.03)",
        WebkitBackdropFilter: "blur(6px) brightness(1.03)",
        background:
          "radial-gradient(circle at 32% 32%, rgba(255,255,255,0.22), rgba(217,143,107,0.06) 65%, transparent)",
        boxShadow:
          "0 8px 24px rgba(58,42,34,0.12), inset 0 1px 6px rgba(255,255,255,0.45)",
      }}
    />
  );
}
