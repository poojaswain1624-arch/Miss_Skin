"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Phone, X } from "lucide-react";
import { CLINIC_CONTACT } from "@/data/clinicData";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

const CONSULT_SUBMITTED_KEY = "misskin_consult_submitted";
const SKIN_CHECK_URL = "https://appointment.misskin.in/skin-check/";
const IDLE_DELAY_MS = 5000;
const SCROLL_END_DELAY_MS = 600;

const SKIN_CHECK_STEPS = [
  "Tell us your main concern",
  "Add a clear, make-up-free photo",
  "Review your snapshot and book a consultation",
];

export function ConsultationPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSkinCheckStarted, setIsSkinCheckStarted] = useState(false);
  const { reducedMotion } = useMotionPreferences();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const hasTriggeredRef = useRef(false);
  const idleTimerRef = useRef<number | null>(null);
  const scrollEndTimerRef = useRef<number | null>(null);

  const dismissPopup = useCallback(() => {
    setIsOpen(false);
    hasTriggeredRef.current = true;
  }, []);

  const canShowPopup = useCallback(() => {
    if (typeof window === "undefined") return false;
    if (hasTriggeredRef.current) return false;
    try {
      if (window.sessionStorage.getItem(CONSULT_SUBMITTED_KEY) === "1") {
        return false;
      }
    } catch {
      // Ignore storage access restrictions
    }
    if (document.querySelector('[role="dialog"]')) return false;
    const apptEl = document.getElementById("appointment");
    if (apptEl && document.activeElement && apptEl.contains(document.activeElement)) {
      return false;
    }
    return true;
  }, []);

  const triggerOpen = useCallback(() => {
    if (!canShowPopup()) return;
    hasTriggeredRef.current = true;
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    if (scrollEndTimerRef.current) window.clearTimeout(scrollEndTimerRef.current);
    setIsOpen(true);
  }, [canShowPopup]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      if (window.sessionStorage.getItem(CONSULT_SUBMITTED_KEY) === "1") {
        hasTriggeredRef.current = true;
        return;
      }
    } catch {
      // Ignore
    }

    const scheduleIdleTrigger = () => {
      if (hasTriggeredRef.current) return;
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        if (canShowPopup()) {
          triggerOpen();
        } else if (!hasTriggeredRef.current) {
          scheduleIdleTrigger();
        }
      }, IDLE_DELAY_MS);
    };

    const scheduleScrollDoneTrigger = () => {
      if (hasTriggeredRef.current) return;
      if (scrollEndTimerRef.current) return;
      scrollEndTimerRef.current = window.setTimeout(() => {
        scrollEndTimerRef.current = null;
        triggerOpen();
      }, SCROLL_END_DELAY_MS);
    };

    const handleScrollCheck = () => {
      const docHeight = document.documentElement.scrollHeight;
      const reachedBottom =
        docHeight > window.innerHeight + 200 &&
        window.scrollY + window.innerHeight >= docHeight - 140;
      if (reachedBottom) {
        scheduleScrollDoneTrigger();
      }
    };

    const handleUserActivity = () => {
      scheduleIdleTrigger();
    };

    scheduleIdleTrigger();

    const footerEl = document.querySelector("footer");
    let observer: IntersectionObserver | null = null;
    if (footerEl && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            scheduleScrollDoneTrigger();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(footerEl);
    }

    window.addEventListener("scroll", handleScrollCheck, { passive: true });
    window.addEventListener("wheel", handleUserActivity, { passive: true });
    window.addEventListener("pointerdown", handleUserActivity, { passive: true });
    window.addEventListener("touchstart", handleUserActivity, { passive: true });
    window.addEventListener("keydown", handleUserActivity);

    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      if (scrollEndTimerRef.current) window.clearTimeout(scrollEndTimerRef.current);
      observer?.disconnect();
      window.removeEventListener("scroll", handleScrollCheck);
      window.removeEventListener("wheel", handleUserActivity);
      window.removeEventListener("pointerdown", handleUserActivity);
      window.removeEventListener("touchstart", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
    };
  }, [canShowPopup, triggerOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissPopup();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [isOpen, dismissPopup]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="skin-check-popup-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0.15 : 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
          onClick={dismissPopup}
          className="fixed inset-0 z-[85] flex items-center justify-center overflow-y-auto bg-cocoa-deep/80 p-4 sm:p-6"
        >
          <motion.div
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 14 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 8 }
            }
            transition={{
              duration: reducedMotion ? 0.15 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className={`relative my-auto w-full rounded-[2rem] border border-cocoa/15 bg-[#FBF5EC] shadow-2xl ${
              isSkinCheckStarted
                ? "flex max-h-[calc(100dvh-2rem)] max-w-lg flex-col overflow-hidden sm:max-h-[calc(100dvh-3rem)]"
                : "max-h-[92dvh] max-w-md overflow-y-auto p-5 sm:p-7"
            }`}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={dismissPopup}
              aria-label="Close skin check popup"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 bg-cream-soft text-cocoa transition-colors hover:bg-cocoa hover:text-cream sm:right-5 sm:top-5"
            >
              <X className="h-4 w-4" />
            </button>

            {isSkinCheckStarted ? (
              <>
                <h3
                  id="skin-check-popup-title"
                  className="flex min-h-16 shrink-0 items-center px-6 pr-16 font-serif text-2xl text-cocoa sm:min-h-20"
                >
                  Skin check
                </h3>
                <iframe
                  src={SKIN_CHECK_URL}
                  title="Miss Skin skin check questionnaire"
                  className="block h-[min(78dvh,48rem)] min-h-0 w-full border-0"
                />
              </>
            ) : (
              <>
                {/* Warm hero card */}
                <div className="relative overflow-hidden rounded-[1.5rem] border border-cocoa/10 bg-[#EFE4D2] p-5 sm:p-6">
                  {/* Concentric Lens Rings Motif */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none -right-8 -top-8 absolute h-40 w-40 rounded-full border border-cocoa/15"
                  >
                    <div className="absolute inset-5 rounded-full border border-cocoa/15" />
                    <div className="absolute inset-11 rounded-full border border-cocoa/15" />
                  </div>

                  <p className="relative z-10 pr-10 text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa-muted sm:text-[11px]">
                    Doctor-Led Skin Care
                  </p>

                  <h3
                    id="skin-check-popup-title"
                    className="relative z-10 mt-2.5 pr-6 font-serif text-3xl font-normal leading-[1.08] text-cocoa sm:text-[2.15rem]"
                  >
                    Understand your skin,{" "}
                    <em className="italic text-[#8C5A32]">clearly.</em>
                  </h3>

                  <p className="relative z-10 mt-3 text-xs leading-relaxed text-cocoa/80 sm:text-sm">
                    Share a photo and a few details. Get a simple skin snapshot,
                    then talk to a Miss Skin dermatologist about a plan that fits
                    you.
                  </p>
                </div>

                {/* 3 Clear Steps */}
                <ol className="mt-5 space-y-3">
                  {SKIN_CHECK_STEPS.map((step, idx) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8C5A32] text-xs font-medium text-cream">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-cocoa">{step}</span>
                    </li>
                  ))}
                </ol>

                <p className="mt-4 text-xs leading-relaxed text-cocoa-muted">
                  Takes about two minutes. {CLINIC_CONTACT.disclaimer}
                </p>

                <div className="mt-5 space-y-3">
                  <MagneticButton
                    variant="primary"
                    onClick={() => {
                      closeButtonRef.current?.focus({ preventScroll: true });
                      setIsSkinCheckStarted(true);
                    }}
                    className="w-full !bg-[#8C5A32] !border-[#8C5A32] hover:!text-cream"
                  >
                    <span>Start my skin check</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>

                  <a
                    href={CLINIC_CONTACT.phoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-cocoa/15 bg-cream-soft px-4 py-2.5 text-xs font-medium text-cocoa transition-colors hover:border-peach hover:text-peach"
                  >
                    <Phone className="h-3.5 w-3.5 text-peach" />
                    <span>Prefer to talk? Call {CLINIC_CONTACT.phoneDisplay}</span>
                  </a>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
