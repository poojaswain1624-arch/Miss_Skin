"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, Youtube, Phone, Clock } from "lucide-react";
import { CLINIC_CONTACT } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function ClosingLensFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const footer = footerRef.current;
    const portraitWrap = portraitWrapRef.current;
    if (!footer || !portraitWrap || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Closing lens slowly eases back out to reveal the calm human portrait again
      gsap.fromTo(
        portraitWrap,
        {
          clipPath: "circle(18% at 50% 50%)",
          scale: 1.25,
          opacity: 0.45,
        },
        {
          clipPath: "circle(72% at 50% 50%)",
          scale: 1,
          opacity: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: footer,
            start: "top 85%",
            end: "bottom bottom",
            scrub: 1.2,
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, [reducedMotion]);

  const portrait = IMAGE_ASSETS["01-portrait"];

  return (
    <footer
      ref={footerRef}
      className="relative overflow-x-clip bg-cocoa-deep pt-20 pb-12 text-cream sm:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dermis-glow"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Closing Return-to-Portrait Frame */}
        <div className="mb-16 grid items-center gap-8 rounded-[2.25rem] border border-cream/12 bg-cocoa/50 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.24em] text-peach-soft">
              Return to the Surface · 0.0 mm
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-cream sm:text-4xl">
              Healthy skin begins with unhurried diagnosis.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/75">
              {CLINIC_CONTACT.disclaimer}
            </p>
          </div>

          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div
              ref={portraitWrapRef}
              className="relative aspect-[16/10] w-full max-w-md overflow-hidden rounded-[1.75rem] border border-peach/35"
            >
              <Image
                src={portrait.src}
                alt="Calm natural portrait returning at the end of the Misskin skin journey"
                fill
                sizes="(max-width: 768px) 100vw, 448px"
                placeholder="blur"
                blurDataURL={portrait.blurDataURL}
                className="object-cover object-[65%_30%]"
              />
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid gap-10 border-t border-cream/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-2xl tracking-[0.1em] text-cream">
              MISSKIN
            </p>
            <p className="mt-3 text-xs leading-relaxed text-cream/75">
              Doctor-led medical and aesthetic dermatology across Jayanagar, RR
              Nagar, HRBR Layout, and Sadashivanagar in Bengaluru.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-peach-soft">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
              <li>
                <Link href="/#about" className="hover:text-peach-soft transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-peach-soft transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#appointment" className="hover:text-peach-soft transition-colors">
                  Appointment
                </Link>
              </li>
              <li>
                <Link href="/#clinics" className="hover:text-peach-soft transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-peach-soft">
              Clinic Hours &amp; Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <span>{CLINIC_CONTACT.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-peach" />
                <a href={CLINIC_CONTACT.phoneHref} className="hover:text-peach-soft">
                  {CLINIC_CONTACT.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-peach-soft">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/85">
              <li>
                <a
                  href={CLINIC_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-peach-soft"
                >
                  <Instagram className="h-4 w-4 text-peach" />
                  <span>{CLINIC_CONTACT.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-peach-soft"
                >
                  <Youtube className="h-4 w-4 text-peach" />
                  <span>{CLINIC_CONTACT.youtubeHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/65 sm:flex-row sm:items-center">
          <p>© 2026 Misskin</p>
          <p>{CLINIC_CONTACT.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
