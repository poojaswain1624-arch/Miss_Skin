"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SKIN_CONCERNS } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

export function ConcernSelectorSection() {
  const [selectedId, setSelectedId] = useState(SKIN_CONCERNS[0].id);
  const activeConcern =
    SKIN_CONCERNS.find((c) => c.id === selectedId) || SKIN_CONCERNS[0];
  const activeImg = IMAGE_ASSETS[activeConcern.imageKey];
  const { reducedMotion } = useMotionPreferences();

  return (
    <section
      id="concerns"
      aria-labelledby="concerns-heading"
      className="relative overflow-x-clip bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal variant="lensClip" className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
              Layer 01 · Clinical Triage
            </p>
            <h2
              id="concerns-heading"
              className="mt-2 font-serif text-3xl font-normal leading-tight text-cocoa sm:text-4xl lg:text-5xl"
            >
              What Brings You In?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-cocoa-muted">
            Select a concern to view the visual assessment, skin depth involved,
            and our dermatologist-led care pathway.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column (4 cols): 5 Concern Tabs matching right card height */}
          <div
            role="tablist"
            aria-label="Skin concerns"
            className="flex flex-col justify-between gap-2.5 lg:col-span-4"
          >
            {SKIN_CONCERNS.map((concern, index) => {
              const isActive = concern.id === selectedId;
              return (
                <button
                  key={concern.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedId(concern.id)}
                  data-cursor="expand"
                  className="group relative flex items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-colors duration-500"
                >
                  {isActive && (
                    <motion.span
                      layoutId="concern-lens-ring"
                      transition={
                        reducedMotion
                          ? { duration: 0.1 }
                          : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="glass-card absolute inset-0 rounded-2xl border-peach/50"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-3.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs transition-all duration-500 ${
                        isActive
                          ? "border-peach bg-peach/15 text-cocoa"
                          : "border-cocoa/20 text-cocoa-muted group-hover:border-cocoa/40"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span>
                      <span className="block font-serif text-lg font-medium text-cocoa sm:text-xl">
                        {concern.name}
                      </span>
                      <span className="block text-[11px] tracking-wide text-cocoa-muted">
                        {concern.layerTag} · {concern.depthMm}
                      </span>
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`relative z-10 h-2.5 w-2.5 shrink-0 rounded-full border transition-all duration-500 ${
                      isActive
                        ? "border-peach bg-peach shadow-[0_0_0_5px_rgba(217,143,107,0.18)]"
                        : "border-cocoa/25 bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column (8 cols): Side-by-Side Image + Clinical Summary Card (balanced compact height) */}
          <div className="lg:col-span-8">
            <div className="glass-card flex h-full flex-col justify-center overflow-hidden rounded-[2rem] p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeConcern.id}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{
                    duration: reducedMotion ? 0.2 : 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="grid gap-6 md:grid-cols-12 md:items-center"
                >
                  {/* Visual Guide (3:2 uncropped) */}
                  <div className="md:col-span-6 xl:col-span-7">
                    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.35rem] border border-cocoa/12 bg-cream-soft">
                      {activeImg?.available && activeImg.src ? (
                        <Image
                          src={activeImg.src}
                          alt={`${activeConcern.name} visual assessment at Misskin Bangalore`}
                          fill
                          sizes="(max-width: 768px) 92vw, (max-width: 1280px) 45vw, 440px"
                          placeholder="blur"
                          blurDataURL={activeImg.blurDataURL}
                          className="object-contain"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-cocoa-muted">
                          {activeConcern.name}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Clinical Context */}
                  <div className="flex flex-col justify-between md:col-span-6 xl:col-span-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sand/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-cocoa">
                          <span className="h-1.5 w-1.5 rounded-full bg-peach" />
                          Depth {activeConcern.depthMm}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-serif text-2xl font-normal text-cocoa sm:text-3xl">
                        {activeConcern.name}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-cocoa-muted">
                        {activeConcern.summary}
                      </p>

                      <div className="mt-4 rounded-xl border border-cocoa/10 bg-cream/70 p-3.5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cocoa-muted">
                          Clinical Pathway
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-cocoa">
                          {activeConcern.recommendedApproach}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <MagneticButton
                        href={`/services?concern=${activeConcern.slug}`}
                        variant="primary"
                        className="!px-5 !py-2.5 !text-xs"
                      >
                        Explore Treatment
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </MagneticButton>
                      <span className="text-[11px] text-cocoa-muted">
                        Assessed in person
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
