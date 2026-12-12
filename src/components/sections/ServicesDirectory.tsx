"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SKIN_CONCERNS, TREATMENTS, CLINIC_CONTACT } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ServicesDirectory() {
  const searchParams = useSearchParams();
  const initialConcern = searchParams.get("concern") || "all";
  const [selectedConcern, setSelectedConcern] = useState(initialConcern);

  useEffect(() => {
    const param = searchParams.get("concern");
    if (param) setSelectedConcern(param);
  }, [searchParams]);

  const filtered =
    selectedConcern === "all"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.concernSlugs.includes(selectedConcern));

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pt-36">
      <div className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
          Clinical Dermatology &amp; Aesthetics · Bangalore
        </p>
        <Reveal
          as="h1"
          variant="headline"
          immediate
          text="Skin & Laser Treatments"
          className="mt-3 font-serif text-4xl font-normal text-cocoa sm:text-5xl lg:text-6xl"
        />
        <p className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base">
          Every procedure at Misskin is recommended only after an in-person
          dermatologist assessment of your skin type, medical history, and
          healing goals.
        </p>
      </div>

      {/* Concern Filter Pills */}
      <div className="mt-10 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setSelectedConcern("all")}
          className={`rounded-full px-5 py-2 text-xs font-medium transition-colors duration-500 ${
            selectedConcern === "all"
              ? "bg-cocoa text-cream"
              : "border border-cocoa/15 bg-cream-soft text-cocoa-muted hover:border-cocoa/35"
          }`}
        >
          All Treatments
        </button>
        {SKIN_CONCERNS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedConcern(c.slug)}
            className={`rounded-full px-5 py-2 text-xs font-medium transition-colors duration-500 ${
              selectedConcern === c.slug
                ? "bg-cocoa text-cream"
                : "border border-cocoa/15 bg-cream-soft text-cocoa-muted hover:border-cocoa/35"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Treatment Grid */}
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => {
          const imgAsset = IMAGE_ASSETS[item.imageKey];
          return (
            <Reveal
              key={item.id}
              variant="cardRise"
              delay={idx * 0.08}
              className="glass-card flex flex-col overflow-hidden rounded-[2rem]"
            >
              <div className="flex h-52 w-full shrink-0 items-center justify-center bg-gradient-to-b from-sand/40 to-cream/70 p-4">
                <div className="relative h-40 w-40 overflow-hidden rounded-full border border-peach/45">
                  {imgAsset?.available && imgAsset.src ? (
                    <Image
                      src={imgAsset.src}
                      alt={`${item.name} at Misskin Bangalore`}
                      fill
                      sizes="160px"
                      placeholder="blur"
                      blurDataURL={imgAsset.blurDataURL}
                      data-reveal-image
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-sand text-sm text-cocoa-muted">
                      {item.name}
                    </div>
                  )}
                </div>
              </div>

              <div className="relative z-10 flex flex-1 flex-col justify-between border-t border-cocoa/10 bg-cream-soft/85 p-7">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-peach">
                    {item.depthTag}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-cocoa">
                    {item.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-cocoa-muted">
                    {item.fullDesc}
                  </p>

                  <dl className="mt-5 space-y-2 border-t border-cocoa/10 pt-4 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-cocoa-muted">Session</dt>
                      <dd className="font-medium text-cocoa">
                        {item.details.sessionTime}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-cocoa-muted">Downtime</dt>
                      <dd className="font-medium text-cocoa">
                        {item.details.downtime}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6">
                  <MagneticButton href="/#appointment" variant="primary" className="w-full">
                    Book Consultation
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <p className="mt-12 text-center text-xs text-cocoa-muted">
        {CLINIC_CONTACT.disclaimer} Treatment is offered only after a dermatologist
        confirms it suits you.
      </p>
    </section>
  );
}
