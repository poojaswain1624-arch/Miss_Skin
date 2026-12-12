"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { CLINIC_BRANCHES, CLINIC_CONTACT } from "@/data/clinicData";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

export function ClinicsSection() {
  const [activeId, setActiveId] = useState(CLINIC_BRANCHES[0].id);
  const activeBranch =
    CLINIC_BRANCHES.find((b) => b.id === activeId) || CLINIC_BRANCHES[0];
  const { reducedMotion } = useMotionPreferences();

  return (
    <section
      id="clinics"
      aria-labelledby="clinics-heading"
      className="relative overflow-x-clip bg-sand/35 py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
              Layer 10 · Bangalore Locations
            </p>
            <Reveal
              as="h2"
              variant="headline"
              text="Four Clinics Across Bengaluru"
              className="mt-3 font-serif text-3xl font-normal leading-[1.15] text-cocoa sm:text-4xl lg:text-5xl"
            />
            <p
              id="clinics-heading"
              className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base"
            >
              Visit your nearest Misskin branch for an in-person dermatologist
              evaluation. Open daily from {CLINIC_CONTACT.hours}.
            </p>
          </div>

          <div className="glass-card inline-flex items-center gap-3 self-start rounded-full px-5 py-2.5 text-xs text-cocoa">
            <Clock className="h-4 w-4 text-peach" />
            <span>{CLINIC_CONTACT.hours}</span>
          </div>
        </div>

        {/* 4 Branch Tabs */}
        <div
          role="tablist"
          aria-label="Misskin Bangalore clinics"
          className="mt-12 flex flex-wrap gap-2.5"
        >
          {CLINIC_BRANCHES.map((branch) => {
            const isSelected = branch.id === activeId;
            return (
              <button
                key={branch.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveId(branch.id)}
                data-cursor="expand"
                className={`relative rounded-full px-6 py-3 text-sm font-medium transition-colors duration-500 ${
                  isSelected
                    ? "text-cream"
                    : "border border-cocoa/15 bg-cream-soft text-cocoa hover:border-cocoa/35"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="branch-tab-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0.1 }
                        : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="absolute inset-0 rounded-full bg-cocoa"
                  />
                )}
                <span className="relative z-10">{branch.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Branch Card with Interactive Embedded Map */}
        <Reveal variant="lensClip" className="mt-8">
          <div className="glass-card grid gap-8 overflow-hidden rounded-[2.25rem] p-5 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6">
              <div className="flex items-center gap-3">
                {/* Slow pulsing map-pin */}
                <div className="relative flex h-11 w-11 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="animate-lens-pulse absolute inset-0 rounded-full border border-peach/65 bg-peach/20"
                  />
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-peach text-cream">
                    <MapPin className="h-4 w-4" />
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-normal text-cocoa">
                    Misskin · {activeBranch.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-cocoa-muted">
                    {activeBranch.area}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-cocoa">
                {activeBranch.address}
              </p>

              <div className="mt-6 flex flex-wrap gap-6 text-sm text-cocoa-muted">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-peach" />
                  {activeBranch.hours}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-peach" />
                  {activeBranch.phone}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <MagneticButton
                  href={CLINIC_CONTACT.phoneHref}
                  variant="primary"
                >
                  <Phone className="h-4 w-4" />
                  Call {activeBranch.phone}
                </MagneticButton>

                <MagneticButton
                  href={activeBranch.mapsUrl}
                  variant="secondary"
                >
                  <Navigation className="h-4 w-4" />
                  Directions
                </MagneticButton>
              </div>
            </div>

            {/* Live Interactive Google Map Embed */}
            <div className="min-w-0 lg:col-span-6">
              <div className="relative aspect-[16/11] min-h-[270px] w-full overflow-hidden rounded-[1.75rem] border border-cocoa/15 bg-sand/50 shadow-inner">
                <iframe
                  key={activeBranch.id}
                  title={`Google Map location for Misskin ${activeBranch.name}, Bengaluru`}
                  src={activeBranch.embedUrl}
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />

                <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-cocoa/15 bg-cream/92 px-3.5 py-1.5 text-[11px] font-medium text-cocoa shadow-sm backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-peach" />
                  <span>{activeBranch.name} · {activeBranch.coordinatesLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
