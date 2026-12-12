"use client";

import React from "react";
import { CLINIC_STATS } from "@/data/clinicData";
import { Reveal } from "@/components/ui/Reveal";

export function StatsSection() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="relative overflow-x-clip bg-cocoa-deep py-20 text-cream sm:py-24 lg:py-28"
    >
      {/* Dermis Peach Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dermis-glow"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-peach-soft">
              Layer 03 · Practice Overview
            </p>
            <h2
              id="stats-heading"
              className="mt-2 font-serif text-3xl font-normal text-cream sm:text-4xl"
            >
              Steady Clinical Practice Across Bangalore
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-cream/70">
            Practice metrics shown are provisional placeholders awaiting final
            clinic confirmation.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CLINIC_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className="glass-card-dark rounded-[1.75rem] p-7 transition-transform duration-700"
            >
              <div className="flex items-center justify-between">
                <span className="h-2.5 w-2.5 rounded-full border border-peach/80 bg-peach/20" />
                <span className="text-[10px] uppercase tracking-[0.18em] text-peach-soft/80">
                  Clinic Milestone
                </span>
              </div>

              <Reveal
                variant="counter"
                targetValue={stat.value}
                suffix={stat.suffix}
                delay={idx * 0.1}
                className="mt-6 font-serif text-4xl font-normal tracking-tight text-cream sm:text-5xl"
              />

              <p className="mt-2 text-sm font-medium text-cream/85">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
