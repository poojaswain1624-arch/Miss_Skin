"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal, ShieldCheck } from "lucide-react";
import { CLINIC_CONTACT } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ResultCaseItem {
  id: string;
  tag: string;
  title: string;
  beforeKey: "results1Before" | "results2Before";
  afterKey: "results1After" | "results2After";
  altBefore: string;
  altAfter: string;
  caption: string;
  objectPosition: string;
}

const RESULT_CASES: ResultCaseItem[] = [
  {
    id: "case-1",
    tag: "Case 01",
    title: "Skin Clarity & Tone",
    beforeKey: "results1Before",
    afterKey: "results1After",
    altBefore: "Before clinical skin care session — Case 01",
    altAfter: "After clinical skin care follow-up — Case 01",
    caption: "Baseline and follow-up documentation under consistent clinic lighting.",
    objectPosition: "object-center",
  },
  {
    id: "case-2",
    tag: "Case 02",
    title: "Barrier & Texture",
    beforeKey: "results2Before",
    afterKey: "results2After",
    altBefore: "Before barrier and tone assessment — Case 02",
    altAfter: "After dermatologist-guided skin protocol — Case 02",
    caption: "Measured against baseline assessment photographs at clinical review.",
    objectPosition: "object-center",
  },
];

function BeforeAfterCard({ item }: { item: ResultCaseItem }) {
  const containerRef = useRef<HTMLDivElement>(null);
  // 0% = full After picture visible, 100% = full Before picture visible
  const [splitX, setSplitX] = useState(50);
  const [dragging, setDragging] = useState(false);

  const beforeImg = IMAGE_ASSETS[item.beforeKey];
  const afterImg = IMAGE_ASSETS[item.afterKey];

  const updateSplit = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSplitX(pct);
  };

  return (
    <article className="glass-card flex flex-col overflow-hidden rounded-[2rem] p-4 sm:p-5">
      <div
        ref={containerRef}
        role="slider"
        aria-label={`${item.title} before and after comparison slider`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(splitX)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setSplitX((p) => Math.max(0, p - 5));
          if (e.key === "ArrowRight") setSplitX((p) => Math.min(100, p + 5));
          if (e.key === "Home") setSplitX(0);
          if (e.key === "End") setSplitX(100);
        }}
        onPointerDown={(e) => {
          setDragging(true);
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          updateSplit(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) updateSplit(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className="relative aspect-square w-full cursor-ew-resize select-none overflow-hidden rounded-[1.5rem] border border-cocoa/12 bg-sand/40 touch-pan-y"
      >
        {/* Full BEFORE image (base layer) */}
        {beforeImg?.available && beforeImg.src && (
          <Image
            src={beforeImg.src}
            alt={item.altBefore}
            fill
            sizes="(max-width: 768px) 92vw, 380px"
            placeholder="blur"
            blurDataURL={beforeImg.blurDataURL}
            draggable={false}
            className={`pointer-events-none object-cover ${item.objectPosition}`}
          />
        )}

        {/* Full AFTER image clipped smoothly from splitX% -> 100% */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: `inset(0 0 0 ${splitX}%)`,
          }}
        >
          {afterImg?.available && afterImg.src && (
            <Image
              src={afterImg.src}
              alt={item.altAfter}
              fill
              sizes="(max-width: 768px) 92vw, 480px"
              placeholder="blur"
              blurDataURL={afterImg.blurDataURL}
              draggable={false}
              className={`object-cover ${item.objectPosition}`}
            />
          )}
        </div>

        {/* Corner Badges */}
        <span
          className={`pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-cocoa/75 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-md transition-opacity duration-300 ${
            splitX < 16 ? "opacity-0" : "opacity-100"
          }`}
        >
          Before
        </span>
        <span
          className={`pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-cream/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-cocoa backdrop-blur-md transition-opacity duration-300 ${
            splitX > 84 ? "opacity-0" : "opacity-100"
          }`}
        >
          After
        </span>

        {/* Divider Line + Glass Lens Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
          style={{ left: `${splitX}%` }}
        >
          <div className="mx-auto h-full w-[2px] bg-white/90 shadow-[0_0_10px_rgba(58,42,34,0.35)]" />
          <div
            className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/85 shadow-lens"
            style={{
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              background:
                "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.45), rgba(217,143,107,0.18))",
            }}
          >
            <MoveHorizontal className="h-4 w-4 text-cocoa" />
          </div>
        </div>
      </div>

      {/* Card Footer & Quick Full-Picture Controls */}
      <div className="mt-4 flex flex-1 flex-col justify-between px-1">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-peach">
            <span>{item.tag}</span>
            <div className="flex items-center gap-3 text-[11px] normal-case tracking-normal text-cocoa-muted">
              <button
                type="button"
                onClick={() => setSplitX(100)}
                className="underline decoration-peach/60 underline-offset-4 hover:text-cocoa"
              >
                Full Before
              </button>
              <button
                type="button"
                onClick={() => setSplitX(0)}
                className="underline decoration-peach/60 underline-offset-4 hover:text-cocoa"
              >
                Full After
              </button>
            </div>
          </div>

          <h3 className="mt-2 font-serif text-2xl font-medium text-cocoa">
            {item.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-cocoa-muted">
            {item.caption}
          </p>
        </div>
      </div>
    </article>
  );
}

export function ResultsSection() {
  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="relative overflow-x-clip bg-cream py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
              Layer 06 · Clinical Documentation
            </p>
            <Reveal
              as="h2"
              variant="headline"
              text="Photo-Documented Skin Progress"
              className="mt-3 font-serif text-3xl font-normal leading-[1.15] text-cocoa sm:text-4xl lg:text-5xl"
            />
            <p
              id="results-heading"
              className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base"
            >
              Our dermatologists assess barrier health, medical history, and
              photo-documented baselines before recommending a session. Drag any
              slider all the way left or right to display the full picture.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <MagneticButton href="/#appointment" variant="primary">
              Consult Your Dermatologist
            </MagneticButton>
          </div>
        </div>

        {/* Two Interactive Before/After Sliders Balanced Side-by-Side */}
        <Reveal variant="lensClip" className="mt-12">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10">
            {RESULT_CASES.map((item) => (
              <BeforeAfterCard key={item.id} item={item} />
            ))}
          </div>
        </Reveal>

        <div className="mt-8 flex items-center justify-center gap-2.5 text-center text-xs text-cocoa-muted">
          <ShieldCheck className="h-4 w-4 shrink-0 text-peach" />
          <span>{CLINIC_CONTACT.disclaimer}</span>
        </div>
      </div>
    </section>
  );
}
