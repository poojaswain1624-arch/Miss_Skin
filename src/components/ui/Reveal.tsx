"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export type RevealVariant =
  | "headline"
  | "fadeUp"
  | "lensClip"
  | "cardRise"
  | "focusIn"
  | "counter";

interface RevealProps {
  children?: React.ReactNode;
  variant?: RevealVariant;
  className?: string;
  delay?: number;
  /** Used when variant === "headline" */
  text?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div" | "span";
  /** Used when variant === "counter" */
  targetValue?: number;
  suffix?: string;
  /** Trigger immediately on mount instead of waiting for ScrollTrigger (e.g. above-the-fold Hero) */
  immediate?: boolean;
}

export function Reveal({
  children,
  variant = "fadeUp",
  className = "",
  delay = 0,
  text,
  as: Tag = "div",
  targetValue = 0,
  suffix = "",
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        if (variant === "counter") {
          const counterNode = el.querySelector("[data-counter-value]");
          if (counterNode) {
            counterNode.textContent = `${targetValue.toLocaleString("en-IN")}${suffix}`;
          }
        }
        gsap.fromTo(
          el,
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: "power2.out", clearProps: "opacity" }
        );
        return;
      }

      if (variant === "headline") {
        const words = el.querySelectorAll("[data-reveal-word]");
        if (!words.length) return;

        const animVars: gsap.TweenVars = {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.4,
          stagger: 0.12,
          delay,
          ease: "expo.out",
          clearProps: "filter,transform",
        };

        gsap.set(words, { opacity: 0, y: 24, filter: "blur(12px)" });

        if (immediate) {
          gsap.to(words, animVars);
        } else {
          gsap.to(words, {
            ...animVars,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        }
        return;
      }

      if (variant === "lensClip") {
        gsap.set(el, {
          clipPath: "circle(0% at 50% 50%)",
          opacity: 0.35,
        });
        const tweenVars: gsap.TweenVars = {
          clipPath: "circle(145% at 50% 50%)",
          opacity: 1,
          duration: 1.85,
          delay,
          ease: "power2.inOut",
          clearProps: "clipPath",
        };
        if (immediate) {
          gsap.to(el, tweenVars);
        } else {
          gsap.to(el, {
            ...tweenVars,
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true,
            },
          });
        }
        return;
      }

      if (variant === "cardRise") {
        const img = el.querySelector("[data-reveal-image]");
        gsap.set(el, { opacity: 0, y: 40 });
        if (img) {
          gsap.set(img, { scale: 1.1 });
        }

        const tl = gsap.timeline({
          delay,
          scrollTrigger: immediate
            ? undefined
            : {
                trigger: el,
                start: "top 86%",
                once: true,
              },
        });

        tl.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: "expo.out",
          clearProps: "transform",
        });

        if (img) {
          tl.to(
            img,
            {
              scale: 1,
              duration: 1.9,
              ease: "power2.inOut",
            },
            0
          );
        }
        return;
      }

      if (variant === "focusIn") {
        gsap.set(el, { opacity: 0.15, filter: "blur(8px)", scale: 1.04 });
        gsap.to(el, {
          opacity: 1,
          filter: "blur(0px)",
          scale: 1,
          duration: 1.65,
          delay,
          ease: "power2.inOut",
          clearProps: "filter,transform",
          scrollTrigger: immediate
            ? undefined
            : {
                trigger: el,
                start: "top 84%",
                once: true,
              },
        });
        return;
      }

      if (variant === "counter") {
        const counterNode = el.querySelector("[data-counter-value]");
        if (!counterNode) return;
        const obj = { val: 0 };
        counterNode.textContent = `0${suffix}`;
        gsap.to(obj, {
          val: targetValue,
          duration: 3.0,
          delay,
          ease: "expo.out",
          scrollTrigger: {
            trigger: el,
            // Trigger when ~40% of the element/section enters viewport
            start: "top 60%",
            once: true,
          },
          onUpdate: () => {
            counterNode.textContent = `${Math.round(obj.val).toLocaleString("en-IN")}${suffix}`;
          },
        });
        return;
      }

      // Default: fadeUp
      gsap.set(el, { opacity: 0, y: 28 });
      const fadeVars: gsap.TweenVars = {
        opacity: 1,
        y: 0,
        duration: 1.4,
        delay,
        ease: "expo.out",
        clearProps: "transform",
      };
      if (immediate) {
        gsap.to(el, fadeVars);
      } else {
        gsap.to(el, {
          ...fadeVars,
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [variant, delay, targetValue, suffix, immediate, reducedMotion]);

  if (variant === "headline" && text) {
    const words = text.split(" ");
    return (
      <Tag
        ref={ref as React.RefObject<never>}
        className={`pt-[0.12em] pb-[0.08em] overflow-visible ${className}`}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            data-reveal-word
            className="inline-block will-change-transform"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </Tag>
    );
  }

  if (variant === "counter") {
    return (
      <Tag ref={ref as React.RefObject<never>} className={className}>
        <span data-counter-value>0{suffix}</span>
      </Tag>
    );
  }

  return (
    <Tag ref={ref as React.RefObject<never>} className={className}>
      {children}
    </Tag>
  );
}
