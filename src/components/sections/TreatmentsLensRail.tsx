"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, X, Sparkles } from "lucide-react";
import { TREATMENTS, TreatmentItem, CLINIC_CONTACT } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

export function TreatmentsLensRail() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState<TreatmentItem | null>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded]);

  const stepPrev = () =>
    setActiveIndex((prev) => (prev - 1 + TREATMENTS.length) % TREATMENTS.length);
  const stepNext = () =>
    setActiveIndex((prev) => (prev + 1) % TREATMENTS.length);

  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="relative overflow-x-clip bg-cream py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
              Layer 04 · Clinical Procedures
            </p>
            <Reveal
              as="h2"
              variant="headline"
              text="Treatments Under the Lens"
              className="mt-3 font-serif text-3xl font-normal leading-[1.15] text-cocoa sm:text-4xl lg:text-5xl"
            />
            <p
              id="treatments-heading"
              className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base"
            >
              Every procedure at Misskin is guided by an in-person skin
              assessment. Select any treatment to inspect its clinical overview.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous treatment"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/20 bg-cream-soft text-cocoa transition-colors duration-500 hover:border-cocoa hover:bg-sand/50"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="whitespace-nowrap text-xs font-medium tracking-[0.2em] text-cocoa-muted">
              0{activeIndex + 1} / 0{TREATMENTS.length}
            </span>
            <button
              type="button"
              onClick={stepNext}
              aria-label="Next treatment"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/20 bg-cream-soft text-cocoa transition-colors duration-500 hover:border-cocoa hover:bg-sand/50"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Flush Balanced 12-Column Grid:
            - Desktop (lg+): Row 1 = 3 equal cards (col-span-4), Row 2 = 4 equal cards (col-span-3) -> 100% full-width rows, zero orphan gaps
            - Tablet (sm..lg): 2-col grid with the 7th card spanning full 2 cols horizontally */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {TREATMENTS.map((item, idx) => {
            const isFocused = idx === activeIndex;
            const imgAsset = IMAGE_ASSETS[item.imageKey];
            const isTopRowDesktop = idx < 3;
            const isLastTabletWide = idx === 6;

            const spanClass = isTopRowDesktop
              ? "lg:col-span-4"
              : isLastTabletWide
                ? "sm:col-span-2 lg:col-span-3"
                : "lg:col-span-3";

            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => {
                  setActiveIndex(idx);
                  setExpanded(item);
                }}
                data-cursor="expand"
                className={`group flex h-full flex-col overflow-hidden rounded-[1.85rem] border text-left transition-all duration-700 ${spanClass} ${
                  isLastTabletWide ? "sm:flex-row lg:flex-col" : ""
                } ${
                  isFocused
                    ? "border-peach/80 bg-cream-soft shadow-lens z-20"
                    : "border-cocoa/12 bg-cream-soft/80 hover:border-peach/45 hover:bg-cream-soft z-10"
                }`}
              >
                {/* Clean bounded image frame — proportional height, zero awkward overlay circles */}
                <div
                  className={`p-3 pb-0 ${
                    isLastTabletWide
                      ? "sm:w-1/2 sm:pb-3 sm:pr-0 lg:w-full lg:pb-0 lg:pr-3"
                      : ""
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-[1.35rem] bg-sand/40 ${
                      isTopRowDesktop ? "h-56" : "h-48"
                    } ${isLastTabletWide ? "sm:h-full sm:min-h-[13rem] lg:h-48 lg:min-h-0" : ""}`}
                  >
                    {imgAsset?.available && imgAsset.src ? (
                      <Image
                        src={imgAsset.src}
                        alt={`${item.name} treatment at Misskin Skin Clinic Bangalore`}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px"
                        placeholder="blur"
                        blurDataURL={imgAsset.blurDataURL}
                        className={`object-cover transition-transform duration-1000 ${
                          isFocused
                            ? "scale-[1.03]"
                            : "scale-100 group-hover:scale-[1.03]"
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cream to-sand text-xs text-cocoa-muted">
                        {item.name}
                      </div>
                    )}
                  </div>
                </div>

                {/* Separate text block below — crisp spacing, no truncated ellipses */}
                <div className="relative z-10 flex flex-1 flex-col justify-between p-5 pt-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-peach">
                      {item.depthTag}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-cocoa">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                      {item.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-cocoa/10 pt-3.5 text-xs font-medium text-cocoa">
                    <span>Inspect detail</span>
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-500 ${
                        isFocused
                          ? "border-peach bg-peach text-cream"
                          : "border-cocoa/20 text-cocoa"
                      }`}
                    >
                      +
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs tracking-wide text-cocoa-muted">
          Treatment is offered only after a dermatologist confirms it suits you.
        </p>
      </div>

      {/* Full-Screen Circular Clip-Path Treatment Detail Modal (z-[80]) */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="treatment-modal-title"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: "circle(0% at 50% 50%)", opacity: 0.7 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { clipPath: "circle(150% at 50% 50%)", opacity: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: "circle(0% at 50% 50%)", opacity: 0.4 }
            }
            transition={{
              duration: reducedMotion ? 0.25 : 1.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-cocoa-deep/95 p-4 text-cream backdrop-blur-xl sm:p-8"
          >
            <div className="glass-card-dark relative my-auto w-full max-w-4xl overflow-hidden rounded-[2.25rem] p-6 sm:p-10">
              <button
                type="button"
                onClick={() => setExpanded(null)}
                aria-label="Close treatment details"
                className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-cocoa/70 text-cream transition-colors hover:bg-peach hover:text-cocoa-deep"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid gap-8 md:grid-cols-12 md:items-center">
                <div className="flex justify-center md:col-span-5">
                  <div className="relative h-64 w-64 overflow-hidden rounded-full border border-peach/45 sm:h-72 sm:w-72">
                    {IMAGE_ASSETS[expanded.imageKey]?.available && (
                      <Image
                        src={IMAGE_ASSETS[expanded.imageKey].src}
                        alt={expanded.name}
                        fill
                        sizes="288px"
                        className="object-cover"
                      />
                    )}
                  </div>
                </div>

                <div className="md:col-span-7">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-peach-soft">
                    <Sparkles className="h-3.5 w-3.5" />
                    {expanded.depthTag}
                  </span>

                  <h3
                    id="treatment-modal-title"
                    className="mt-3 font-serif text-3xl font-normal text-cream sm:text-4xl"
                  >
                    {expanded.name}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-cream/85 sm:text-base">
                    {expanded.fullDesc}
                  </p>

                  <dl className="mt-6 grid gap-4 rounded-2xl border border-cream/15 bg-cocoa/50 p-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-peach-soft">
                        Session Duration
                      </dt>
                      <dd className="mt-1 text-sm text-cream">
                        {expanded.details.sessionTime}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-peach-soft">
                        Typical Recovery
                      </dt>
                      <dd className="mt-1 text-sm text-cream">
                        {expanded.details.downtime}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-peach-soft">
                        Clinical Suitability
                      </dt>
                      <dd className="mt-1 text-sm text-cream/90">
                        {expanded.details.suitability}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs text-cream/70">
                    {CLINIC_CONTACT.disclaimer} Treatment is offered only after a
                    dermatologist confirms it suits you.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <MagneticButton
                      href="/#appointment"
                      variant="dark"
                      onClick={() => setExpanded(null)}
                    >
                      Request Consultation
                    </MagneticButton>
                    <MagneticButton
                      href="/services"
                      variant="secondary"
                      className="!border-cream/30 !text-cream"
                      onClick={() => setExpanded(null)}
                    >
                      View All Services
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
