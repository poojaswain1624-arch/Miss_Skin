"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, X } from "lucide-react";
import { CLINIC_BRANCHES, CLINIC_CONTACT, SKIN_CONCERNS } from "@/data/clinicData";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

const POPUP_DISMISSED_KEY = "misskin_popup_dismissed";
const CONSULT_SUBMITTED_KEY = "misskin_consult_submitted";
const IDLE_DELAY_MS = 5000;
const SCROLL_END_DELAY_MS = 600;
const OTHER_BRANCH_OPTION = "Other City / Branch";

export function ConsultationPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [concern, setConcern] = useState(SKIN_CONCERNS[0].name);
  const [selectedBranch, setSelectedBranch] = useState(CLINIC_BRANCHES[0].name);
  const [customLocation, setCustomLocation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const { reducedMotion } = useMotionPreferences();
  const hasTriggeredRef = useRef(false);
  const idleTimerRef = useRef<number | null>(null);
  const scrollEndTimerRef = useRef<number | null>(null);

  const dismissPopup = useCallback(() => {
    setIsOpen(false);
    hasTriggeredRef.current = true;
    try {
      window.sessionStorage.setItem(POPUP_DISMISSED_KEY, "1");
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const canShowPopup = useCallback(() => {
    if (typeof window === "undefined") return false;
    if (hasTriggeredRef.current) return false;
    try {
      if (
        window.sessionStorage.getItem(POPUP_DISMISSED_KEY) === "1" ||
        window.sessionStorage.getItem(CONSULT_SUBMITTED_KEY) === "1"
      ) {
        return false;
      }
    } catch {
      // Ignore storage access restrictions
    }
    // Never overlap an already open modal/dialog or interrupt while typing in #appointment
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
    try {
      window.sessionStorage.setItem(POPUP_DISMISSED_KEY, "1");
    } catch {
      // Ignore
    }
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    if (scrollEndTimerRef.current) window.clearTimeout(scrollEndTimerRef.current);
    setIsOpen(true);
  }, [canShowPopup]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      if (
        window.sessionStorage.getItem(POPUP_DISMISSED_KEY) === "1" ||
        window.sessionStorage.getItem(CONSULT_SUBMITTED_KEY) === "1"
      ) {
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
          // If a modal or form input is active, check again after another idle window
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

    const handleScroll = () => {
      scheduleIdleTrigger();
      const docHeight = document.documentElement.scrollHeight;
      const reachedBottom =
        docHeight > window.innerHeight + 200 &&
        window.scrollY + window.innerHeight >= docHeight - 140;
      if (reachedBottom) {
        scheduleScrollDoneTrigger();
      }
    };

    const handleActivity = () => {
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

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointerdown", handleActivity, { passive: true });
    window.addEventListener("mousemove", handleActivity, { passive: true });
    window.addEventListener("touchstart", handleActivity, { passive: true });
    window.addEventListener("keydown", handleActivity);

    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      if (scrollEndTimerRef.current) window.clearTimeout(scrollEndTimerRef.current);
      observer?.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointerdown", handleActivity);
      window.removeEventListener("mousemove", handleActivity);
      window.removeEventListener("touchstart", handleActivity);
      window.removeEventListener("keydown", handleActivity);
    };
  }, [canShowPopup, triggerOpen]);

  // Body scroll lock & Escape handler while open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissPopup();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, dismissPopup]);

  const resolvedBranch =
    selectedBranch === OTHER_BRANCH_OPTION
      ? customLocation.trim()
      : selectedBranch;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanPhoneDigits = phone.replace(/\D/g, "");
    if (!name.trim() || cleanPhoneDigits.length < 8) {
      setError("Please enter your full name and a valid phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (selectedBranch === OTHER_BRANCH_OPTION && !customLocation.trim()) {
      setError("Please enter your city or preferred branch location.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const searchParams =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search)
          : null;

      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          concern,
          branch: resolvedBranch,
          utm_source: searchParams?.get("utm_source") ?? "",
          utm_medium: searchParams?.get("utm_medium") ?? "",
          utm_campaign: searchParams?.get("utm_campaign") || "popup_callback",
          utm_content: searchParams?.get("utm_content") ?? "",
          utm_term: searchParams?.get("utm_term") ?? "",
          gclid: searchParams?.get("gclid") ?? "",
          fbclid: searchParams?.get("fbclid") ?? "",
          landing_page:
            typeof window !== "undefined" ? window.location.href : "",
          referrer:
            typeof document !== "undefined" ? document.referrer : "",
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(
          data.error ||
            "Unable to submit your request right now. Please call +91 95386 66485."
        );
        return;
      }

      try {
        window.sessionStorage.setItem(CONSULT_SUBMITTED_KEY, "1");
        window.sessionStorage.setItem(POPUP_DISMISSED_KEY, "1");
      } catch {
        // Ignore
      }
      setSubmitted(true);
    } catch {
      setError(
        "Connection error while submitting. Please call +91 95386 66485."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consult-popup-title"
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
            className="relative my-auto max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-cocoa/15 bg-[#FBF5EC] p-5 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={dismissPopup}
              aria-label="Close consultation popup"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 bg-cream-soft text-cocoa transition-colors hover:bg-cocoa hover:text-cream"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center justify-center py-6 text-center"
              >
                <div className="relative flex h-20 w-20 items-center justify-center">
                  <svg viewBox="0 0 96 96" className="h-full w-full" fill="none">
                    <motion.circle
                      cx="48"
                      cy="48"
                      r="42"
                      stroke="#D98F6B"
                      strokeWidth="2"
                      initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: reducedMotion ? 0.2 : 0.9,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                    <motion.path
                      d="M31 49.5L43 61.5L66 36.5"
                      stroke="#3A2A22"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        delay: reducedMotion ? 0 : 0.35,
                        duration: reducedMotion ? 0.2 : 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </svg>
                </div>

                <h3
                  id="consult-popup-title"
                  className="mt-4 font-serif text-3xl font-normal text-cocoa"
                >
                  Callback Request Received
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-cocoa-muted">
                  Thank you, <span className="font-medium text-cocoa">{name}</span>.
                  Our front desk team for{" "}
                  <span className="font-medium text-cocoa">{resolvedBranch}</span> will
                  contact you on{" "}
                  <span className="font-medium text-cocoa">{phone}</span> shortly.
                </p>

                <button
                  type="button"
                  onClick={dismissPopup}
                  className="mt-6 rounded-full border border-cocoa/20 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-cocoa transition-colors hover:bg-cocoa hover:text-cream"
                >
                  Return to Website
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2.5 pr-12">
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-peach bg-peach/20"
                  />
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-peach">
                    Dermatologist Consultation
                  </p>
                </div>

                <h3
                  id="consult-popup-title"
                  className="mt-2 pr-8 font-serif text-2xl font-normal leading-tight text-cocoa sm:mt-3 sm:text-3xl"
                >
                  Unsure Which Treatment Fits Your Skin?
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-cocoa-muted sm:mt-2.5 sm:text-sm">
                  Leave your details and preferred branch or city. Our front
                  desk calls back between {CLINIC_CONTACT.hours} to schedule
                  your in-person dermatologist evaluation.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3.5">
                  <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3.5">
                    <div>
                      <label
                        htmlFor="popup-name"
                        className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-cocoa-muted"
                      >
                        Full Name
                      </label>
                      <input
                        id="popup-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-cocoa/15 bg-cream-soft px-3.5 py-2 text-sm text-cocoa placeholder:text-cocoa-muted/55 focus:border-peach focus:outline-none sm:py-2.5"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="popup-phone"
                        className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-cocoa-muted"
                      >
                        Phone Number
                      </label>
                      <input
                        id="popup-phone"
                        name="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-cocoa/15 bg-cream-soft px-3.5 py-2 text-sm text-cocoa placeholder:text-cocoa-muted/55 focus:border-peach focus:outline-none sm:py-2.5"
                      />
                    </div>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3.5">
                    <div>
                      <label
                        htmlFor="popup-email"
                        className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-cocoa-muted"
                      >
                        Email ID
                      </label>
                      <input
                        id="popup-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-cocoa/15 bg-cream-soft px-3.5 py-2 text-sm text-cocoa placeholder:text-cocoa-muted/55 focus:border-peach focus:outline-none sm:py-2.5"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="popup-concern"
                        className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-cocoa-muted"
                      >
                        Primary Concern
                      </label>
                      <select
                        id="popup-concern"
                        name="concern"
                        value={concern}
                        onChange={(e) => setConcern(e.target.value)}
                        className="w-full rounded-xl border border-cocoa/15 bg-cream-soft px-3.5 py-2 text-sm text-cocoa focus:border-peach focus:outline-none sm:py-2.5"
                      >
                        {SKIN_CONCERNS.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                        <option value="General Skin Consultation">
                          General Skin Consultation
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="popup-branch"
                      className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-cocoa-muted"
                    >
                      Preferred Branch / Location
                    </label>
                    <select
                      id="popup-branch"
                      name="branch"
                      value={selectedBranch}
                      onChange={(e) => setSelectedBranch(e.target.value)}
                      className="w-full rounded-xl border border-cocoa/15 bg-cream-soft px-3.5 py-2 text-sm text-cocoa focus:border-peach focus:outline-none sm:py-2.5"
                    >
                      {CLINIC_BRANCHES.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                      <option value={OTHER_BRANCH_OPTION}>
                        {OTHER_BRANCH_OPTION}
                      </option>
                    </select>
                  </div>

                  {selectedBranch === OTHER_BRANCH_OPTION && (
                    <div>
                      <label
                        htmlFor="popup-custom-location"
                        className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-cocoa-muted"
                      >
                        Enter City or Nearest Branch
                      </label>
                      <input
                        id="popup-custom-location"
                        name="customLocation"
                        type="text"
                        required
                        value={customLocation}
                        onChange={(e) => setCustomLocation(e.target.value)}
                        placeholder="e.g., Indiranagar, Hyderabad, Pune..."
                        className="w-full rounded-xl border border-cocoa/15 bg-cream-soft px-3.5 py-2 text-sm text-cocoa placeholder:text-cocoa-muted/55 focus:border-peach focus:outline-none sm:py-2.5"
                      />
                    </div>
                  )}

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <MagneticButton
                      type="submit"
                      variant="primary"
                      disabled={submitting}
                      className="w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {submitting ? "Sending Request..." : "Request Callback"}
                    </MagneticButton>

                    <a
                      href={CLINIC_CONTACT.phoneHref}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-cocoa underline decoration-peach/60 underline-offset-4 hover:text-peach"
                    >
                      <Phone className="h-3.5 w-3.5 text-peach" />
                      Call {CLINIC_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </form>

                <p className="mt-4 border-t border-cocoa/10 pt-3 text-[11px] text-cocoa-muted">
                  {CLINIC_CONTACT.disclaimer}
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
