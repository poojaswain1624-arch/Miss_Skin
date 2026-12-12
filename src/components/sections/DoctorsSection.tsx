"use client";

import React from "react";
import Image from "next/image";
import { DOCTORS } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function DoctorsSection() {
  const leadDoctor = DOCTORS[0];
  if (!leadDoctor) return null;

  const portrait = leadDoctor.imageKey
    ? IMAGE_ASSETS[leadDoctor.imageKey]
    : null;

  return (
    <section
      id="doctors"
      aria-labelledby="doctors-heading"
      className="relative overflow-x-clip bg-sand/30 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
              Layer 07 · Medical Leadership
            </p>
            <Reveal
              as="h2"
              variant="headline"
              text="Qualified Dermatologists"
              className="mt-3 font-serif text-3xl font-normal leading-[1.15] text-cocoa sm:text-4xl lg:text-5xl"
            />
          </div>
          <p
            id="doctors-heading"
            className="max-w-md text-sm leading-relaxed text-cocoa-muted"
          >
            Every consultation and treatment plan is led by a qualified medical
            dermatologist who examines your skin in person and explains options
            plainly.
          </p>
        </div>

        <article className="glass-card mt-12 overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:p-10">
          <div className="grid items-center gap-7 md:grid-cols-12 lg:gap-12">
            {/* Focus-In Portrait Frame (blur 8px -> 0 on scroll) */}
            <div className="md:col-span-5">
              <Reveal
                variant="focusIn"
                className="relative mx-auto flex aspect-[4/4.6] w-full max-w-[360px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-cocoa/10 bg-gradient-to-br from-cream via-cream-soft to-sand/75"
              >
                {portrait?.available && portrait.src && (
                  <Image
                    src={portrait.src}
                    alt={`${leadDoctor.name} — ${leadDoctor.specialty} at Misskin Skin Clinic Bangalore`}
                    fill
                    sizes="(max-width: 768px) 90vw, 360px"
                    placeholder="blur"
                    blurDataURL={portrait.blurDataURL}
                    className="object-cover object-top"
                  />
                )}
              </Reveal>
            </div>

            {/* Editorial Details */}
            <div className="flex flex-col justify-center md:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cocoa/10 pb-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-sand/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-cocoa">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-peach"
                    aria-hidden="true"
                  />
                  {leadDoctor.branch}
                </span>
                <span className="text-xs font-medium tracking-wide text-cocoa-muted">
                  {leadDoctor.credentials}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-3xl font-medium text-cocoa sm:text-4xl">
                {leadDoctor.name}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-peach sm:text-base">
                {leadDoctor.specialty}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base">
                {leadDoctor.bio}
              </p>

              <div className="mt-6 rounded-2xl border border-cocoa/10 bg-cream/65 p-4 sm:p-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-cocoa-muted">
                  Clinical Focus
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-cocoa">
                  {leadDoctor.focus}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <MagneticButton href="/#appointment" variant="primary">
                  Consult With {leadDoctor.name}
                </MagneticButton>
                <span className="text-xs text-cocoa-muted">
                  In-person examination &amp; treatment planning
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
