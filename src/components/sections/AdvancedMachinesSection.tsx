"use client";

import React from "react";
import Image from "next/image";
import { ADVANCED_MACHINES } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";

export function AdvancedMachinesSection() {
  return (
    <section
      id="machines"
      aria-labelledby="machines-heading"
      className="relative overflow-x-clip bg-sand/30 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-peach">
            <span className="h-[1px] w-6 bg-peach/60" aria-hidden="true" />
            04 · Advanced Machines
          </p>
          <Reveal
            as="h2"
            variant="headline"
            text="World-class technology, in expert hands"
            className="mt-4 font-serif text-3xl font-normal leading-[1.15] text-cocoa sm:text-4xl lg:text-5xl"
          />
          <p
            id="machines-heading"
            className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base"
          >
            US FDA-approved, globally trusted platforms — several launched in
            India for the first time — under one roof, operated only by trained
            dermatologists.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {ADVANCED_MACHINES.map((machine, idx) => {
            const imgAsset = IMAGE_ASSETS[machine.imageKey];
            return (
              <Reveal
                key={machine.id}
                variant="cardRise"
                delay={idx * 0.08}
                className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-cocoa/10 bg-[#FFFCF8] shadow-glass transition-all duration-500 hover:-translate-y-1 hover:border-peach/45"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/30">
                  {imgAsset?.available && imgAsset.src ? (
                    <Image
                      src={imgAsset.src}
                      alt={machine.name}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px"
                      placeholder="blur"
                      blurDataURL={imgAsset.blurDataURL}
                      data-reveal-image
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-2">
                    {machine.badges.map((badge) => (
                      <span
                        key={badge.label}
                        className={`inline-block rounded-full px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] ${
                          badge.highlight
                            ? "bg-cocoa text-cream"
                            : "bg-peach/15 text-cocoa"
                        }`}
                      >
                        {badge.label}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-3.5 font-serif text-2xl font-medium leading-snug text-cocoa">
                    {machine.name}
                  </h3>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-cocoa-muted">
                    {machine.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
