"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Pause, Play } from "lucide-react";
import { TESTIMONIALS } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const current = TESTIMONIALS[activeIndex];
  const avatar = IMAGE_ASSETS[current.imageKey];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-x-clip bg-cocoa-deep py-24 text-cream sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dermis-glow"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-peach-soft">
              Layer 08 · Patient Voices
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3 font-serif text-3xl font-normal text-cream sm:text-4xl lg:text-5xl"
            >
              In Their Own Words
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume testimonial rotation" : "Pause testimonial rotation"}
            className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs text-cream/85 transition-colors hover:border-peach hover:text-peach-soft"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {paused ? "Paused" : "7s Slow Drift"}
          </button>
        </div>

        <Reveal variant="fadeUp" className="mt-12">
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative overflow-hidden rounded-[2.25rem] border border-cream/15 bg-cocoa/90 p-7 shadow-glass-dark sm:p-11"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 md:grid-cols-12 md:items-center"
              >
                {/* Slow Ken Burns Circular Avatar */}
                <div className="flex justify-center md:col-span-4 md:justify-start">
                  <div className="relative h-44 w-44 overflow-hidden rounded-full border border-peach/45 shadow-glass-dark sm:h-52 sm:w-52">
                    {avatar?.available && avatar.src ? (
                      <motion.div
                        key={`kb-${current.id}`}
                        initial={reducedMotion ? { scale: 1 } : { scale: 1 }}
                        animate={reducedMotion ? { scale: 1 } : { scale: 1.09 }}
                        transition={{ duration: 7.2, ease: "linear" }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={avatar.src}
                          alt={`${current.name}, ${current.role}`}
                          fill
                          sizes="210px"
                          placeholder="blur"
                          blurDataURL={avatar.blurDataURL}
                          className="object-cover"
                        />
                      </motion.div>
                    ) : (
                      <div className="flex h-full items-center justify-center bg-cocoa font-serif text-3xl text-cream">
                        {current.name[0]}
                      </div>
                    )}
                  </div>
                </div>

                {/* Exact Verified Quote */}
                <div className="md:col-span-8">
                  <Quote className="h-8 w-8 text-peach/65" aria-hidden="true" />
                  <blockquote className="mt-4 font-serif text-2xl font-normal leading-relaxed text-cream sm:text-3xl">
                    “{current.quote}”
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="h-[1px] w-8 bg-peach/60" />
                    <div>
                      <p className="text-base font-medium text-cream">
                        {current.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.2em] text-peach-soft">
                        {current.role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Indicator buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-5">
              <div className="flex items-center gap-2.5">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show testimonial from ${t.name}`}
                    className={`h-2 rounded-full transition-all duration-700 ${
                      idx === activeIndex
                        ? "w-8 bg-peach"
                        : "w-2.5 bg-cream/25 hover:bg-cream/45"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] text-cream/65">
                Verified patient experiences from misskin.in
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
