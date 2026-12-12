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
 * Pinned scroll-scrubbed journey through the 4 skin-depth layers:
 *   01-portrait -> 02-cheek-lens -> 03-skin-texture -> 04-collagen
 *
 * Each layer's zoom origin reads directly from HERO_LENS_CENTERS (x%, y%)
 * so the scale push-in (1 -> ~3.5) lands squarely on that image's glass lens.
 *
 * GSAP ScrollTrigger Timeline Positions (normalized 0.00 -> 1.00 across +=320% pin):
 *   [0.00 - 0.12] Hold Surface portrait (01-portrait); left-45% headline copy & text-area gradient gently fade out.
 *   [0.08 - 0.30] Push into portrait cheek (origin HERO_LENS_CENTERS.portrait, scale 1 -> 2.8) and dissolve cleanly into 02-cheek-lens.
 *   [0.24 - 0.36] Reveal Layer 2 floating label ("Surface Lens · 0.2 mm") with leader line.
 *   [0.34 - 0.58] Push into 02-cheek-lens glass magnifier (origin HERO_LENS_CENTERS.cheekLens, scale 1 -> 3.5) and dissolve into 03-skin-texture.
 *   [0.52 - 0.64] Reveal Layer 3 floating label ("Texture · 0.6 mm") with leader line.
 *   [0.62 - 0.84] Push into 03-skin-texture lens (origin HERO_LENS_CENTERS.texture, scale 1 -> 3.5) and dissolve into 04-collagen.
 *   [0.78 - 0.90] Reveal Layer 4 floating label ("Dermis · 1.8 mm") with leader line.
 *   [0.84 - 1.00] Gentle deep-dermis zoom (origin HERO_LENS_CENTERS.collagen, scale 1 -> 1.45) before releasing to page body.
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

    const ctx = gsap.context(() => {
      gsap.set([layer2Ref.current, layer3Ref.current, layer4Ref.current], {
        opacity: 0,
        scale: 1,
      });
      gsap.set([label2Ref.current, label3Ref.current, label4Ref.current], {
        opacity: 0,
        y: 16,
      });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=320%",
          pin: true,
          scrub: 1.35,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.25) setActiveLayerIndex(0);
            else if (p < 0.54) setActiveLayerIndex(1);
            else if (p < 0.8) setActiveLayerIndex(2);
            else setActiveLayerIndex(3);
          },
        },
      });

      // [0.02 -> 0.14] Fade out left-45% headline and its localized text-area gradient
      tl.to(
        [copyRef.current, textGradientRef.current],
        {
          opacity: 0,
          duration: 0.12,
          ease: "power2.inOut",
        },
        0.02
      ).to(
        copyRef.current,
        {
          y: -28,
          duration: 0.14,
        },
        0.02
      );

      tl.to(
        label1Ref.current,
        { opacity: 0, y: -12, duration: 0.08 },
        0.12
      );

      // [0.08 -> 0.30] Push into 01-portrait cheek centre
      tl.to(
        layer1Ref.current,
        {
          scale: 2.8,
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

      // [0.28 -> 0.36] Reveal Surface Lens label
      tl.to(label2Ref.current, { opacity: 1, y: 0, duration: 0.08 }, 0.28);

      // [0.34 -> 0.58] Push into 02-cheek-lens glass magnifier centre (scale 1 -> 3.5)
      tl.to(
        layer2Ref.current,
        {
          scale: 3.5,
          duration: 0.24,
          ease: "power2.inOut",
        },
        0.34
      );

      tl.to(label2Ref.current, { opacity: 0, y: -12, duration: 0.07 }, 0.48);

      // [0.50 -> 0.60] Cross-dissolve cleanly into full-contrast 03-skin-texture
      tl.to(layer3Ref.current, { opacity: 1, duration: 0.1 }, 0.5).to(
        layer2Ref.current,
        { opacity: 0, duration: 0.08 },
        0.53
      );

      // [0.56 -> 0.64] Reveal Texture label
      tl.to(label3Ref.current, { opacity: 1, y: 0, duration: 0.08 }, 0.56);

      // [0.62 -> 0.84] Push into 03-skin-texture lens centre (scale 1 -> 3.5)
      tl.to(
        layer3Ref.current,
        {
          scale: 3.5,
          duration: 0.22,
          ease: "power2.inOut",
        },
        0.62
      );

      tl.to(label3Ref.current, { opacity: 0, y: -12, duration: 0.07 }, 0.74);

      // [0.76 -> 0.86] Cross-dissolve cleanly into full-contrast 04-collagen (Dermis)
      tl.to(layer4Ref.current, { opacity: 1, duration: 0.1 }, 0.76).to(
        layer3Ref.current,
        { opacity: 0, duration: 0.08 },
        0.79
      );

      // [0.82 -> 0.90] Reveal Dermis label
      tl.to(label4Ref.current, { opacity: 1, y: 0, duration: 0.08 }, 0.82);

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
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const portrait = IMAGE_ASSETS["01-portrait"];
  const cheekLens = IMAGE_ASSETS["02-cheek-lens"];
  const texture = IMAGE_ASSETS["03-skin-texture"];
  const collagen = IMAGE_ASSETS["04-collagen"];

  return (
    <section
      ref={sectionRef}
      aria-label="Skin depth hero journey"
      className="relative min-h-[100svh] w-full overflow-hidden bg-cocoa-deep"
    >
      {/* Visual Layer Stack — full contrast, never washed out */}
      <div className="absolute inset-0 z-10">
        {/* Layer 1: Portrait */}
        <div
          ref={layer1Ref}
          className="absolute inset-0 will-change-transform bg-[#D9CBB8]"
          style={{
            transformOrigin: `${HERO_LENS_CENTERS.portrait.x}% ${HERO_LENS_CENTERS.portrait.y}%`,
          }}
        >
          <div
            className={`relative h-full w-full ${
              reducedMotion ? "" : "animate-slow-breathe"
            }`}
          >
            {/* Mobile (<md): portrait fills lower 50% cleanly below the text block.
                Tablet (md..lg): portrait occupies right 56% so hand/face never touch the 45% headline.
                Desktop (lg+): full-bleed 16:9 composition keeping woman cleanly on the right 55%. */}
            <div className="absolute bottom-0 left-0 right-0 h-[50svh] md:inset-y-0 md:left-[44%] md:right-0 md:h-full md:[mask-image:linear-gradient(to_right,transparent,black_56px)] lg:left-0 lg:[mask-image:none]">
              <Image
                src={portrait.src}
                alt="Woman touching her cheek in warm natural studio light"
                fill
                priority
                sizes="100vw"
                placeholder="blur"
                blurDataURL={portrait.blurDataURL}
                className="object-cover object-[72%_20%] md:object-[62%_28%] lg:object-right"
              />
            </div>
          </div>
        </div>

        {/* Layer 2: Cheek Close-Up with Glass Lens (100% contrast) */}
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
            className="object-cover object-center"
          />
        </div>

        {/* Layer 3: Skin Texture Close-Up (100% contrast) */}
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
            className="object-cover object-center"
          />
        </div>

        {/* Layer 4: Collagen Fibres & Capillaries (100% contrast) */}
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
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Localized Gradient Behind Text ONLY — keeps portrait and lens images rich and crisp */}
      <div
        ref={textGradientRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[54svh] bg-gradient-to-b from-cream via-cream/92 to-transparent md:inset-y-0 md:left-0 md:right-auto md:h-full md:w-[54%] lg:w-[48%] md:bg-gradient-to-r md:from-[#DFD3C2]/95 md:via-[#DFD3C2]/80 md:to-transparent"
      />

      {/* Left 45% Hero Copy Zone — strictly non-overlapping across 360px, 768px, 1440px */}
      <div className="relative z-20 mx-auto flex h-full min-h-[100svh] max-w-7xl flex-col justify-start px-5 pt-24 sm:px-8 md:justify-center md:pt-16 lg:px-12">
        <div
          ref={copyRef}
          className="w-full max-w-lg md:w-[45%] md:max-w-none md:pr-6"
        >
          <div className="mb-3.5 inline-flex items-center gap-2.5 rounded-full border border-cocoa/15 bg-cream/85 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-peach" />
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-cocoa">
              Doctor-Led Dermatology · Bangalore
            </span>
          </div>

          <Reveal
            as="h1"
            variant="headline"
            immediate
            text="Skin Care Led by Qualified Dermatologists"
            className="font-serif text-[2rem] font-normal leading-[1.12] tracking-[-0.015em] text-cocoa sm:text-[2.6rem] md:text-[2.75rem] lg:text-[3.65rem] xl:text-[4.1rem]"
          />

          <Reveal
            as="p"
            variant="fadeUp"
            delay={0.32}
            immediate
            className="mt-3.5 max-w-md text-[13px] leading-relaxed text-cocoa-muted sm:text-[15px] md:mt-5 md:text-base"
          >
            Misskin Skin Clinic is a dermatology clinic in Bangalore. We assess
            skin concerns in person, explain what is causing them, and discuss
            treatment options suited to your skin type and medical history.
          </Reveal>

          <Reveal
            variant="fadeUp"
            delay={0.46}
            immediate
            className="mt-5 flex flex-wrap items-center gap-4 md:mt-7"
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

      {/* Floating Layer Labels with Thin Leader Lines */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div
          ref={label1Ref}
          className="hidden md:flex items-center gap-4 max-w-xs lg:max-w-md"
        >
          <div className="glass-card rounded-2xl px-4 py-2.5">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cocoa">
              <span className="h-1.5 w-1.5 rounded-full bg-peach" />
              <span>{DEPTH_LAYERS[0].depthLabel}</span>
              <span className="text-cocoa-muted">· {DEPTH_LAYERS[0].depthMm}</span>
            </div>
            <p className="mt-1 text-xs text-cocoa-muted">
              {DEPTH_LAYERS[0].caption}
            </p>
          </div>
          <span className="h-[1px] w-16 bg-cocoa/35" />
          <span className="h-2 w-2 rounded-full border border-cocoa/50" />
        </div>

        <div
          ref={label2Ref}
          className="pointer-events-none absolute bottom-0 left-5 flex items-center gap-3 opacity-0 sm:left-8 lg:left-12"
        >
          <div className="glass-card rounded-2xl px-4 py-2.5 max-w-xs sm:max-w-sm">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cocoa">
              <span className="h-1.5 w-1.5 rounded-full bg-peach" />
              <span>{DEPTH_LAYERS[1].depthLabel}</span>
              <span className="text-cocoa-muted">· {DEPTH_LAYERS[1].depthMm}</span>
            </div>
            <p className="mt-1 text-xs text-cocoa-muted">
              {DEPTH_LAYERS[1].caption}
            </p>
          </div>
          <span className="hidden h-[1px] w-20 bg-white/75 sm:block" />
        </div>

        <div
          ref={label3Ref}
          className="pointer-events-none absolute bottom-0 left-5 flex items-center gap-3 opacity-0 sm:left-8 lg:left-12"
        >
          <div className="glass-card rounded-2xl px-4 py-2.5 max-w-xs sm:max-w-sm">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cocoa">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" />
              <span>{DEPTH_LAYERS[2].depthLabel}</span>
              <span className="text-cocoa-muted">· {DEPTH_LAYERS[2].depthMm}</span>
            </div>
            <p className="mt-1 text-xs text-cocoa-muted">
              {DEPTH_LAYERS[2].caption}
            </p>
          </div>
          <span className="hidden h-[1px] w-20 bg-white/75 sm:block" />
        </div>

        <div
          ref={label4Ref}
          className="pointer-events-none absolute bottom-0 left-5 flex items-center gap-3 opacity-0 sm:left-8 lg:left-12"
        >
          <div className="glass-card-dark rounded-2xl px-4 py-2.5 text-cream max-w-xs sm:max-w-sm">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-peach-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-peach" />
              <span>{DEPTH_LAYERS[3].depthLabel}</span>
              <span className="text-cream/75">· {DEPTH_LAYERS[3].depthMm}</span>
            </div>
            <p className="mt-1 text-xs text-cream/90">
              {DEPTH_LAYERS[3].caption}
            </p>
          </div>
          <span className="hidden h-[1px] w-20 bg-peach/75 sm:block" />
        </div>
      </div>

      {/* Depth Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-5 z-30 flex items-center gap-1.5 md:right-16"
      >
        {DEPTH_LAYERS.map((layer, idx) => (
          <span
            key={layer.id}
            className={`h-1.5 rounded-full transition-all duration-700 ${
              idx === activeLayerIndex ? "w-6 bg-peach" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
