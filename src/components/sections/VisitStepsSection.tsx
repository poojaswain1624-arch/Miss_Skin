"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { Pause, Play, Volume2, VolumeX, ArrowRight } from "lucide-react";
import { VISIT_STEPS } from "@/data/clinicData";
import { Reveal } from "@/components/ui/Reveal";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

/** Video cue timestamps (seconds) aligned to each of the 4 visit stages */
const STEP_VIDEO_CUES = [0, 1.8, 4.2, 7.0];

const STEP_STAGE_TAGS = [
  "Arrival & Scheduling",
  "Dermatoscopy & History",
  "Personalised Skin Plan",
  "Gentle Care & Aftercare",
];

export function VisitStepsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    if (reducedMotion) {
      setIsPlaying(false);
    }
  }, [reducedMotion]);

  // Sync active step smoothly with video playback
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const handleTimeUpdate = () => {
      const t = vid.currentTime;
      if (t < 1.8) setActiveStep(0);
      else if (t < 4.2) setActiveStep(1);
      else if (t < 7.0) setActiveStep(2);
      else setActiveStep(3);
    };

    vid.addEventListener("timeupdate", handleTimeUpdate);
    return () => vid.removeEventListener("timeupdate", handleTimeUpdate);
  }, []);

  // Scroll-scrubbed self-drawing hairline + subtle alternating step entrances
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        if (trackLineRef.current) {
          gsap.fromTo(
            trackLineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 65%",
                end: "center 55%",
                scrub: 1.1,
              },
            }
          );
        }

        const steps = section.querySelectorAll("[data-visit-step]");
        gsap.fromTo(
          steps,
          { opacity: 0, y: 24, rotate: (i) => (i % 2 === 0 ? -1.2 : 1.2) },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 1.25,
            stagger: 0.12,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: steps[0],
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      mm.add("(max-width: 767px)", () => {
        if (mobileLineRef.current) {
          gsap.fromTo(
            mobileLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 65%",
                end: "bottom 80%",
                scrub: 1.1,
              },
            }
          );
        }

        const steps = section.querySelectorAll("[data-visit-step]");
        steps.forEach((step) => {
          gsap.fromTo(
            step,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 1.15,
              ease: "expo.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: step,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  const jumpToStep = (idx: number) => {
    setActiveStep(idx);
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = STEP_VIDEO_CUES[idx] ?? 0;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const currentStep = VISIT_STEPS[activeStep] || VISIT_STEPS[0];

  return (
    <section
      id="visit"
      ref={sectionRef}
      aria-labelledby="visit-heading"
      className="relative overflow-x-clip bg-sand/30 py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Heading */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
              Layer 05 · Consultation Rhythm
            </p>
            <Reveal
              as="h2"
              variant="headline"
              text="How a Visit Works"
              className="mt-3 font-serif text-3xl font-normal leading-[1.15] text-cocoa sm:text-4xl lg:text-5xl"
            />
          </div>
          <p
            id="visit-heading"
            className="max-w-md text-sm leading-relaxed text-cocoa-muted sm:text-base"
          >
            Four unhurried steps from your first call to written aftercare and
            a scheduled review.
          </p>
        </div>

        {/* Balanced Cinema Video + Editorial Active Step Spotlight */}
        <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Clean Uncluttered 16:9 Cinema Frame (7 cols) */}
          <Reveal variant="lensClip" className="lg:col-span-7">
            <div className="relative aspect-video w-full overflow-hidden rounded-[2rem] border border-cocoa/12 bg-cocoa-deep shadow-glass">
              <video
                ref={videoRef}
                src="/videos/visit-experience.mp4"
                autoPlay={!reducedMotion}
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                aria-label="Walkthrough of a dermatology consultation, treatment, and written aftercare at Misskin"
                className="h-full w-full object-cover scale-[1.06] origin-top-left"
              />

              {/* Subtle circular glass controls tucked cleanly at bottom-right */}
              <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause visit video" : "Play visit video"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-cocoa/55 text-cream backdrop-blur-md transition-colors hover:bg-peach hover:text-cocoa-deep"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5 translate-x-[1px]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute visit audio" : "Mute visit audio"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-cocoa/55 text-cream backdrop-blur-md transition-colors hover:bg-peach hover:text-cocoa-deep"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Editorial Active Step Spotlight (5 cols — matches video height with zero empty void) */}
          <div className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-[2rem] p-7 sm:p-9 lg:min-h-[340px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.step}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{
                    duration: reducedMotion ? 0.2 : 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-peach">
                      <span className="h-1.5 w-1.5 rounded-full bg-peach" />
                      {STEP_STAGE_TAGS[activeStep]}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-cocoa-muted">
                      {activeStep + 1} / 4
                    </span>
                  </div>

                  <p
                    aria-hidden="true"
                    className="mt-4 font-serif text-6xl font-normal leading-none text-peach/45 sm:text-7xl"
                  >
                    {currentStep.step}
                  </p>

                  <h3 className="mt-3 font-serif text-3xl font-normal text-cocoa">
                    {currentStep.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-cocoa-muted sm:text-base">
                    {currentStep.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 flex items-center justify-between border-t border-cocoa/10 pt-4">
                <span className="text-xs text-cocoa-muted">
                  Select any step below to jump
                </span>
                <button
                  type="button"
                  onClick={() => jumpToStep((activeStep + 1) % VISIT_STEPS.length)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-cocoa transition-colors hover:text-peach"
                >
                  Next Step
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Editorial Rail Below Video */}
        <div className="relative mt-14 md:mt-16">
          {/* Desktop Horizontal Self-Drawing Line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-2.5 hidden h-[1.5px] bg-cocoa/12 md:block"
          >
            <div
              ref={trackLineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-peach via-rose to-cocoa"
            />
          </div>

          {/* Mobile Vertical Self-Drawing Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3 top-3 w-[1.5px] bg-cocoa/12 md:hidden"
          >
            <div
              ref={mobileLineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-peach via-rose to-cocoa"
            />
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-4 md:gap-6">
            {VISIT_STEPS.map((item, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  data-visit-step
                  onClick={() => jumpToStep(idx)}
                  data-cursor="expand"
                  className="group relative flex flex-col pl-9 text-left md:pl-0 md:pt-8"
                >
                  {/* Lens Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-3 top-1.5 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border transition-all duration-500 md:left-0 md:top-0 md:translate-x-0 ${
                      isActive
                        ? "scale-110 border-peach bg-peach shadow-[0_0_0_6px_rgba(217,143,107,0.2)]"
                        : "border-peach/50 bg-cream group-hover:border-peach"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-cream" : "bg-peach"
                      }`}
                    />
                  </span>

                  <div
                    className={`w-full rounded-2xl border p-4 transition-all duration-500 md:border-0 md:bg-transparent md:p-0 ${
                      isActive
                        ? "border-peach/55 bg-cream-soft/80 md:opacity-100"
                        : "border-cocoa/10 bg-cream-soft/40 opacity-75 group-hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`font-serif text-3xl font-normal transition-colors duration-500 ${
                          isActive ? "text-peach" : "text-cocoa/45"
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-cocoa-muted">
                        Step {idx + 1}
                      </span>
                    </div>

                    <h4 className="mt-2 font-serif text-xl font-medium text-cocoa">
                      {item.title}
                    </h4>

                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-cocoa-muted">
                      {item.description}
                    </p>

                    <span
                      aria-hidden="true"
                      className={`mt-4 hidden h-[1.5px] rounded-full transition-all duration-700 md:block ${
                        isActive ? "w-14 bg-peach" : "w-6 bg-cocoa/15 group-hover:w-10"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
