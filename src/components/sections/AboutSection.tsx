"use client";

import React from "react";
import Image from "next/image";
import { ABOUT_PILLARS } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  const aboutPortrait = IMAGE_ASSETS.aboutClinic;
  const clinicInterior = IMAGE_ASSETS.clinicInterior;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip bg-sand/35 py-28 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="pt-2 lg:col-span-6">
            <Reveal variant="fadeUp">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
                Layer 02 · Clinical Philosophy
              </p>
            </Reveal>
            <Reveal
              as="h2"
              variant="headline"
              text="A Dermatology Clinic in Bangalore"
              className="mt-3 font-serif text-3xl font-normal leading-[1.18] text-cocoa sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="lg:col-span-6">
            <Reveal variant="fadeUp" delay={0.15}>
              <p
                id="about-heading"
                className="text-sm leading-relaxed text-cocoa-muted sm:text-base lg:text-lg"
              >
                Misskin brings medical and aesthetic dermatology together under
                one roof. Every patient is first seen by a dermatologist who
                examines the skin, reviews medical history and current
                medicines, and explains the options—including when no treatment
                is needed.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Asymmetric editorial image (capped size) + clinic suite card */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal
            variant="lensClip"
            className="relative flex justify-center lg:col-span-5 lg:justify-start"
          >
            <div className="relative aspect-[2/3] w-full max-w-[360px] overflow-hidden rounded-[2rem] border border-cocoa/12 bg-sand">
              {aboutPortrait?.available && aboutPortrait.src ? (
                <Image
                  src={aboutPortrait.src}
                  alt="Calm serene treatment care at Misskin Skin Clinic Bangalore"
                  fill
                  sizes="(max-width: 768px) 90vw, 360px"
                  placeholder="blur"
                  blurDataURL={aboutPortrait.blurDataURL}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-cream to-sand text-sm text-cocoa-muted">
                  Misskin Clinical Suite
                </div>
              )}
            </div>
          </Reveal>

          <Reveal
            variant="cardRise"
            delay={0.15}
            className="relative z-10 lg:col-span-7"
          >
            <div className="glass-card rounded-[2rem] p-7 sm:p-10">
              <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-peach">
                    Unhurried Consultations
                  </p>
                  <p className="mt-3 font-serif text-2xl leading-snug text-cocoa sm:text-3xl">
                    Diagnosis before procedure. Care tailored to Indian skin
                    physiology.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-cocoa-muted">
                    Whether a concern responds best to a simple barrier
                    prescription or a calibrated laser protocol, we take the
                    time to walk you through the cause, timeline, and aftercare
                    clearly.
                  </p>
                </div>

                {/* Capped clinic interior thumbnail (never stretched full-bleed) */}
                <div className="flex justify-center sm:col-span-5 sm:justify-end">
                  <div className="relative aspect-[6/7] w-full max-w-[220px] overflow-hidden rounded-2xl border border-cocoa/12 bg-sand">
                    {clinicInterior?.available && clinicInterior.src ? (
                      <Image
                        src={clinicInterior.src}
                        alt="Misskin clinic interior reception and consultation environment"
                        fill
                        sizes="220px"
                        placeholder="blur"
                        blurDataURL={clinicInterior.blurDataURL}
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-cocoa-muted">
                        Clinic Interior
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Three Pillars */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.number}
              variant="cardRise"
              delay={idx * 0.12}
              className="glass-card flex flex-col justify-between rounded-[1.75rem] p-7 sm:p-8"
            >
              <div>
                <span className="font-serif text-5xl font-normal leading-none text-peach/80">
                  {pillar.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl font-medium text-cocoa">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cocoa-muted">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-cocoa/70">
                <span className="h-2 w-2 rounded-full border border-peach" />
                <span>Misskin Clinical Standard</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
