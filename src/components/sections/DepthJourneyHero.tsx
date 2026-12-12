"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight } from "lucide-react";
import { DEPTH_LAYERS, HERO_LENS_CENTERS } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * DepthJourneyHero
 * Sticky scroll-scrubbed journey through the 4 skin-depth layers:
 *   01-portrait -> 02-cheek-lens -> 03-skin-texture -> 04-collagen
 *
 * Uses a sticky 100dvh frame inside a 420svh scroll runway so mobile browsers
 * (Chrome/Safari dynamic toolbars) stay full-bleed with zero bottom gaps.
 *
 * GSAP ScrollTrigger Timeline Positions (normalized 0.00 -> 1.00):
 *   [0.00 - 0.12] Hold Surface portrait (01-portrait); intro copy & desktop gradient gently fade out.
 *   [0.08 - 0.30] Push into portrait cheek and dissolve cleanly into 02-cheek-lens.
 *   [0.24 - 0.36] Reveal Layer 2 floating label ("Surface Lens · 0.2 mm") with leader line.
 *   [0.34 - 0.58] Push into 02-cheek-lens glass magnifier (scale 1 -> 3.5) and dissolve into 03-skin-texture.
 *   [0.52 - 0.64] Reveal Layer 3 floating label ("Texture · 0.6 mm") with leader line.
 *   [0.62 - 0.84] Push into 03-skin-texture lens (scale 1 -> 3.5) and dissolve into 04-collagen.
 *   [0.78 - 0.90] Reveal Layer 4 floating label ("Dermis · 1.8 mm") with leader line.
 *   [0.84 - 1.00] Gentle deep-dermis zoom (scale 1 -> 1.45) before releasing to page body.
 */
export function DepthJourneyHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const textGradientRef = useRef<HTMLDivElement>(null);

  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const layer4Ref = useRef<HTMLDivElement>(null);

  const label1Ref = useRef<HTMLDivElement>(null);
  const label2Ref = useRef<HTMLDivElement>(null);
  const label3Ref = useRef<HTMLDivElement>(null);
  const label4Ref = useRef<HTMLDivElement>(null);

  const [activeLayerIndex, setActiveLayerIndex] = useState(0);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isMobile } = context.conditions ?? { isMobile: false };

        gsap.set(layer1Ref.current, {
          transformOrigin: isMobile
            ? "50% 45%"
            : `${HERO_LENS_CENTERS.portrait.x}% ${HERO_LENS_CENTERS.portrait.y}%`,
        });
        gsap.set(layer2Ref.current, {
          opacity: 0,
          scale: 1,
          transformOrigin: isMobile
            ? "50% 48%"
            : `${HERO_LENS_CENTERS.cheekLens.x}% ${HERO_LENS_CENTERS.cheekLens.y}%`,
        });
        gsap.set(layer3Ref.current, {
          opacity: 0,
          scale: 1,
          transformOrigin: isMobile
            ? "50% 50%"
            : `${HERO_LENS_CENTERS.texture.x}% ${HERO_LENS_CENTERS.texture.y}%`,
        });
        gsap.set(layer4Ref.current, {
          opacity: 0,
          scale: 1,
          transformOrigin: isMobile
            ? "50% 50%"
            : `${HERO_LENS_CENTERS.collagen.x}% ${HERO_LENS_CENTERS.collagen.y}%`,
        });

        gsap.set([label2Ref.current, label3Ref.current, label4Ref.current], {
          opacity: 0,
          y: 16,
        });

        // On mobile, Layer 1 floating pill stays hidden until the bottom cream hero card fades out
        if (isMobile) {
          gsap.set(label1Ref.current, { opacity: 0, y: 12 });
        } else {
          gsap.set(label1Ref.current, { opacity: 1, y: 0 });
        }

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.25,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.25) setActiveLayerIndex(0);
              else if (p < 0.54) setActiveLayerIndex(1);
              else if (p < 0.8) setActiveLayerIndex(2);
              else setActiveLayerIndex(3);
            },
          },
        });

        // [0.02 -> 0.14] Fade out initial headline card/copy and desktop text-area gradient
        tl.to(
          [copyRef.current, textGradientRef.current],
          {
            opacity: 0,
            duration: 0.1,
            ease: "power2.inOut",
          },
          0.02
        ).to(
          copyRef.current,
          {
            y: isMobile ? 24 : -28,
            duration: 0.12,
          },
          0.02
        );

        if (isMobile) {
          tl.to(
            label1Ref.current,
            { opacity: 1, y: 0, duration: 0.05 },
            0.07
          ).to(
            label1Ref.current,
            { opacity: 0, y: -12, duration: 0.05 },
            0.22
          );
        } else {
          tl.to(
            label1Ref.current,
            { opacity: 0, y: -12, duration: 0.07 },
            0.18
          );
        }

        // [0.08 -> 0.30] Push into 01-portrait cheek centre
        tl.to(
          layer1Ref.current,
          {
            scale: isMobile ? 2.15 : 2.8,
            duration: 0.22,
            ease: "power2.inOut",
          },
          0.08
        );

        // [0.22 -> 0.32] Cross-dissolve cleanly into full-contrast 02-cheek-lens
        tl.to(layer2Ref.current, { opacity: 1, duration: 0.1 }, 0.22).to(
          layer1Ref.current,
          { opacity: 0, duration: 0.08 },
          0.25
        );

        // [0.24 -> 0.30] Reveal Surface Lens label cleanly as Layer 2 enters
        tl.to(label2Ref.current, { opacity: 1, y: 0, duration: 0.06 }, 0.24);

        // [0.34 -> 0.58] Push into 02-cheek-lens glass magnifier centre (scale 1 -> 3.5 desktop / 2.6 mobile)
        tl.to(
          layer2Ref.current,
          {
            scale: isMobile ? 2.6 : 3.5,
            duration: 0.24,
            ease: "power2.inOut",
          },
          0.34
        );

        tl.to(label2Ref.current, { opacity: 0, y: -12, duration: 0.06 }, 0.5);

        // [0.50 -> 0.60] Cross-dissolve cleanly into full-contrast 03-skin-texture
        tl.to(layer3Ref.current, { opacity: 1, duration: 0.1 }, 0.5).to(
          layer2Ref.current,
          { opacity: 0, duration: 0.08 },
          0.53
        );

        // [0.53 -> 0.59] Reveal Texture label
        tl.to(label3Ref.current, { opacity: 1, y: 0, duration: 0.06 }, 0.53);

        // [0.62 -> 0.84] Push into 03-skin-texture lens centre
        tl.to(
          layer3Ref.current,
          {
            scale: isMobile ? 2.5 : 3.5,
            duration: 0.22,
            ease: "power2.inOut",
          },
          0.62
        );

        tl.to(label3Ref.current, { opacity: 0, y: -12, duration: 0.06 }, 0.76);

        // [0.76 -> 0.86] Cross-dissolve cleanly into full-contrast 04-collagen (Dermis)
        tl.to(layer4Ref.current, { opacity: 1, duration: 0.1 }, 0.76).to(
          layer3Ref.current,
          { opacity: 0, duration: 0.08 },
          0.79
        );

        // [0.79 -> 0.85] Reveal Dermis label
        tl.to(label4Ref.current, { opacity: 1, y: 0, duration: 0.06 }, 0.79);

        // [0.86 -> 1.00] Deep-dermis drift toward collagen centre
        tl.to(
          layer4Ref.current,
          {
            scale: 1.45,
            duration: 0.14,
            ease: "power2.inOut",
          },
          0.86
        );
      }
    );

    return () => mm.revert();
  }, [reducedMotion]);

  const portrait = IMAGE_ASSETS["01-portrait"];
  const cheekLens = IMAGE_ASSETS["02-cheek-lens"];
  const texture = IMAGE_ASSETS["03-skin-texture"];
  const collagen = IMAGE_ASSETS["04-collagen"];

  return (
    <section
      ref={sectionRef}
      aria-label="Skin depth hero journey"
      className={`relative w-full bg-cocoa-deep ${
        reducedMotion ? "h-[100svh] min-h-[600px]" : "h-[420svh]"
      }`}
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-cocoa-deep">
        {/* Visual Layer Stack — full-screen edge-to-edge on mobile and desktop */}
        <div className="absolute inset-0 z-10">
          {/* Layer 1: Portrait */}
          <div
            ref={layer1Ref}
            className="absolute inset-0 bg-[#D9CBB8] will-change-transform"
            style={{
              transformOrigin: `${HERO_LENS_CENTERS.portrait.x}% ${HERO_LENS_CENTERS.portrait.y}%`,
            }}
          >
            <div
              className={`relative h-full w-full ${
                reducedMotion ? "" : "animate-slow-breathe"
              }`}
            >
              {/* Mobile (<md): full-screen portrait so zero empty space shows during scroll.
                  Tablet (md..lg): right 56% portrait + smooth left fade to preserve 45% headline space.
                  Desktop (lg+): full-bleed 16:9 canvas keeping woman cleanly on the right 55%. */}
              <div className="absolute inset-0 md:left-[44%] md:[mask-image:linear-gradient(to_right,transparent,black_56px)] lg:left-0 lg:[mask-image:none]">
                <Image
                  src={portrait.src}
                  alt="Woman touching her cheek in warm natural studio light"
                  fill
                  priority
                  sizes="100vw"
                  placeholder="blur"
                  blurDataURL={portrait.blurDataURL}
                  className="object-cover object-[68%_18%] md:object-[62%_28%] lg:object-right"
                />
              </div>
            </div>
          </div>

          {/* Layer 2: Cheek Close-Up with Glass Lens */}
          <div
            ref={layer2Ref}
            className={`absolute inset-0 opacity-0 will-change-transform ${
              reducedMotion ? "hidden" : ""
            }`}
            style={{
              transformOrigin: `${HERO_LENS_CENTERS.cheekLens.x}% ${HERO_LENS_CENTERS.cheekLens.y}%`,
            }}
          >
            <Image
              src={cheekLens.src}
              alt="Close-up of cheek skin observed through a glass clinical lens"
              fill
              sizes="100vw"
              placeholder="blur"
              blurDataURL={cheekLens.blurDataURL}
              className="object-cover object-[64.5%_40%] md:object-center"
            />
          </div>

          {/* Layer 3: Skin Texture Close-Up */}
          <div
            ref={layer3Ref}
            className={`absolute inset-0 opacity-0 will-change-transform ${
              reducedMotion ? "hidden" : ""
            }`}
            style={{
              transformOrigin: `${HERO_LENS_CENTERS.texture.x}% ${HERO_LENS_CENTERS.texture.y}%`,
            }}
          >
            <Image
              src={texture.src}
              alt="Magnified skin micro-texture inside a glass magnifier circle"
              fill
              sizes="100vw"
              placeholder="blur"
              blurDataURL={texture.blurDataURL}
              className="object-cover object-[53%_52%] md:object-center"
            />
          </div>

          {/* Layer 4: Collagen Fibres & Capillaries */}
          <div
            ref={layer4Ref}
            className={`absolute inset-0 opacity-0 will-change-transform ${
              reducedMotion ? "hidden" : ""
            }`}
            style={{
              transformOrigin: `${HERO_LENS_CENTERS.collagen.x}% ${HERO_LENS_CENTERS.collagen.y}%`,
            }}
          >
            <Image
              src={collagen.src}
              alt="Dermal collagen fibre lattice and fine capillaries at 1.8 mm depth"
              fill
              sizes="100vw"
              placeholder="blur"
              blurDataURL={collagen.blurDataURL}
              className="object-cover object-[53%_53%] md:object-center"
            />
          </div>
        </div>

        {/* Localized Left Gradient Behind Text on Tablet/Desktop ONLY */}
        <div
          ref={textGradientRef}
          aria-hidden="true"
          className="pointer-events-none hidden md:block md:absolute md:inset-y-0 md:left-0 md:z-[15] md:h-full md:w-[54%] lg:w-[48%] md:bg-gradient-to-r md:from-[#DFD3C2]/95 md:via-[#DFD3C2]/80 md:to-transparent"
        />

        {/* Hero Copy Zone:
            Mobile (<md): sleek frosted cream card anchored at bottom, keeping the full face unobstructed above.
            Tablet/Desktop (md+): crisp non-overlapping left 45% column. */}
        <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-10 sm:px-8 md:justify-center md:pb-0 md:pt-16 lg:px-12">
          <div
            ref={copyRef}
            className="w-full max-w-lg rounded-[1.75rem] border border-white/80 bg-cream/95 p-5 shadow-glass backdrop-blur-xl md:w-[45%] md:max-w-none md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pr-6 md:shadow-none md:backdrop-blur-none"
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cocoa/15 bg-cream-soft/90 px-3 py-1 backdrop-blur-md">
              <span className="h-2 w-2 shrink-0 rounded-full bg-peach" />
              <span className="whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.14em] text-cocoa sm:text-[11px] sm:tracking-[0.18em]">
                Doctor-Led Dermatology · Bangalore
              </span>
            </div>

            <Reveal
              as="h1"
              variant="headline"
              immediate
              text="Skin Care Led by Qualified Dermatologists"
              className="font-serif text-[1.75rem] font-normal leading-[1.1] tracking-[-0.015em] text-cocoa sm:text-[2.3rem] md:text-[2.75rem] lg:text-[3.65rem] xl:text-[4.1rem]"
            />

            <Reveal
              as="p"
              variant="fadeUp"
              delay={0.32}
              immediate
              className="mt-2.5 max-w-md text-[13px] leading-[1.5] text-cocoa-muted sm:text-[15px] md:mt-5 md:text-base"
            >
              Misskin Skin Clinic is a dermatology clinic in Bangalore. We
              assess skin concerns in person, explain what is causing them, and
              discuss treatment options suited to your skin type and medical
              history.
            </Reveal>

            <Reveal
              variant="fadeUp"
              delay={0.46}
              immediate
              className="mt-4 flex flex-wrap items-center gap-4 md:mt-7"
            >
              <MagneticButton href="/#appointment" variant="primary" magnetic>
                Book Consultation
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>
              <span className="hidden text-xs tracking-[0.12em] text-cocoa-muted sm:inline">
                Scroll slowly to explore depth
              </span>
            </Reveal>
          </div>
        </div>

        {/* Floating Layer Badges (on mobile: sleek dark glass badge at bottom-left during scroll) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 mx-auto max-w-7xl px-4 sm:px-8 md:bottom-6 lg:px-12">
          <div
            ref={label1Ref}
            className="pointer-events-none flex max-w-[18.5rem] items-center gap-4 sm:max-w-sm lg:max-w-md md:opacity-100"
          >
            <div className="rounded-2xl border border-white/15 bg-cocoa-deep/85 px-4 py-2.5 text-cream shadow-glass backdrop-blur-md md:border-cocoa/10 md:bg-cream/90 md:text-cocoa">
              <div className="flex items-center gap-2 whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-peach-soft md:text-[11px] md:text-cocoa">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-peach" />
                <span>01 / 04 · {DEPTH_LAYERS[0].depthLabel}</span>
                <span className="text-cream/75 md:text-cocoa-muted">
                  · {DEPTH_LAYERS[0].depthMm}
                </span>
              </div>
              <p className="mt-1 font-serif text-base leading-snug text-cream md:font-sans md:text-xs md:text-cocoa-muted">
                {DEPTH_LAYERS[0].caption}
              </p>
            </div>
            <span className="hidden h-[1px] w-16 bg-cocoa/35 md:block" />
            <span className="hidden h-2 w-2 rounded-full border border-cocoa/50 md:block" />
          </div>

          <div
            ref={label2Ref}
            className="pointer-events-none absolute bottom-0 left-4 flex items-center gap-3 opacity-0 sm:left-8 lg:left-12"
          >
            <div className="max-w-[18.5rem] rounded-2xl border border-white/15 bg-cocoa-deep/85 px-4 py-2.5 text-cream shadow-glass backdrop-blur-md sm:max-w-sm md:border-cocoa/10 md:bg-cream/90 md:text-cocoa">
              <div className="flex items-center gap-2 whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-peach-soft md:text-[11px] md:text-cocoa">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-peach" />
                <span>02 / 04 · {DEPTH_LAYERS[1].depthLabel}</span>
                <span className="text-cream/75 md:text-cocoa-muted">
                  · {DEPTH_LAYERS[1].depthMm}
                </span>
              </div>
              <p className="mt-1 font-serif text-base leading-snug text-cream md:font-sans md:text-xs md:text-cocoa-muted">
                {DEPTH_LAYERS[1].caption}
              </p>
            </div>
            <span className="hidden h-[1px] w-20 bg-white/75 sm:block" />
          </div>

          <div
            ref={label3Ref}
            className="pointer-events-none absolute bottom-0 left-4 flex items-center gap-3 opacity-0 sm:left-8 lg:left-12"
          >
            <div className="max-w-[18.5rem] rounded-2xl border border-white/15 bg-cocoa-deep/85 px-4 py-2.5 text-cream shadow-glass backdrop-blur-md sm:max-w-sm md:border-cocoa/10 md:bg-cream/90 md:text-cocoa">
              <div className="flex items-center gap-2 whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-peach-soft md:text-[11px] md:text-cocoa">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                <span>03 / 04 · {DEPTH_LAYERS[2].depthLabel}</span>
                <span className="text-cream/75 md:text-cocoa-muted">
                  · {DEPTH_LAYERS[2].depthMm}
                </span>
              </div>
              <p className="mt-1 font-serif text-base leading-snug text-cream md:font-sans md:text-xs md:text-cocoa-muted">
                {DEPTH_LAYERS[2].caption}
              </p>
            </div>
            <span className="hidden h-[1px] w-20 bg-white/75 sm:block" />
          </div>

          <div
            ref={label4Ref}
            className="pointer-events-none absolute bottom-0 left-4 flex items-center gap-3 opacity-0 sm:left-8 lg:left-12"
          >
            <div className="glass-card-dark max-w-[18.5rem] rounded-2xl px-4 py-2.5 text-cream sm:max-w-sm">
              <div className="flex items-center gap-2 whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-peach-soft md:text-[11px]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-peach" />
                <span>04 / 04 · {DEPTH_LAYERS[3].depthLabel}</span>
                <span className="text-cream/75">
                  · {DEPTH_LAYERS[3].depthMm}
                </span>
              </div>
              <p className="mt-1 font-serif text-base leading-snug text-cream md:font-sans md:text-xs md:text-cream/90">
                {DEPTH_LAYERS[3].caption}
              </p>
            </div>
            <span className="hidden h-[1px] w-20 bg-peach/75 sm:block" />
          </div>
        </div>

        {/* Depth Dots */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 right-4 z-30 flex items-center gap-1.5 sm:right-6 md:right-16"
        >
          {DEPTH_LAYERS.map((layer, idx) => (
            <span
              key={layer.id}
              className={`h-1.5 rounded-full transition-all duration-700 ${
                idx === activeLayerIndex ? "w-6 bg-peach" : "w-1.5 bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
