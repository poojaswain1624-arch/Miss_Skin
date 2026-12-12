"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CLINIC_BRANCHES, CLINIC_CONTACT, SKIN_CONCERNS } from "@/data/clinicData";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

export function AppointmentSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [concern, setConcern] = useState(SKIN_CONCERNS[0].name);
  const [branch, setBranch] = useState(CLINIC_BRANCHES[0].name);
  const [date, setDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const { reducedMotion } = useMotionPreferences();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanPhoneDigits = phone.replace(/\D/g, "");
    if (!name.trim() || cleanPhoneDigits.length < 8) {
      setError("Please enter your name and a valid phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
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
          branch,
          date,
          utm_source: searchParams?.get("utm_source") ?? "",
          utm_medium: searchParams?.get("utm_medium") ?? "",
          utm_campaign: searchParams?.get("utm_campaign") ?? "",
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
        window.sessionStorage.setItem("misskin_consult_submitted", "1");
        window.sessionStorage.setItem("misskin_popup_dismissed", "1");
      } catch {
        // Ignore storage restrictions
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
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="relative overflow-x-clip bg-sand/40 py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <Reveal variant="lensClip">
          <div className="glass-card rounded-[2.25rem] p-7 sm:p-11 lg:p-14">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
                  Layer 12 · Book Consultation
                </p>
                <h2
                  id="appointment-heading"
                  className="mt-3 font-serif text-3xl font-normal leading-tight text-cocoa sm:text-4xl"
                >
                  Begin With an In-Person Skin Evaluation
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-cocoa-muted">
                  Leave your preferred branch and date below. Our front desk
                  confirms appointments by phone between {CLINIC_CONTACT.hours}.
                </p>

                <div className="mt-7 space-y-2 border-t border-cocoa/10 pt-5 text-xs text-cocoa-muted">
                  <p>
                    Direct Front Desk:{" "}
                    <a
                      href={CLINIC_CONTACT.phoneHref}
                      className="font-medium text-cocoa underline decoration-peach/60 underline-offset-4"
                    >
                      {CLINIC_CONTACT.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    Clinic Email:{" "}
                    <a
                      href={`mailto:${CLINIC_CONTACT.email}`}
                      className="font-medium text-cocoa underline decoration-peach/60 underline-offset-4"
                    >
                      {CLINIC_CONTACT.email}
                    </a>
                  </p>
                  <p>{CLINIC_CONTACT.disclaimer}</p>
                </div>
              </div>

              <div className="lg:col-span-7">
                {submitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-center justify-center rounded-[1.75rem] border border-peach/30 bg-cream/85 px-6 py-12 text-center"
                  >
                    {/* Lens circle closing into a checkmark */}
                    <div className="relative flex h-24 w-24 items-center justify-center">
                      <svg
                        viewBox="0 0 96 96"
                        className="h-full w-full"
                        fill="none"
                      >
                        <motion.circle
                          cx="48"
                          cy="48"
                          r="42"
                          stroke="#D98F6B"
                          strokeWidth="2"
                          initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: reducedMotion ? 0.2 : 1.0, ease: [0.22, 1, 0.36, 1] }}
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
                            delay: reducedMotion ? 0 : 0.45,
                            duration: reducedMotion ? 0.2 : 0.75,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </svg>
                    </div>

                    <h3 className="mt-5 font-serif text-3xl font-normal text-cocoa">
                      Consultation Request Received
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-cocoa-muted">
                      Thank you, <span className="font-medium text-cocoa">{name}</span>.
                      Our {branch} front desk team will reach out via{" "}
                      <span className="font-medium text-cocoa">{phone}</span> or{" "}
                      <span className="font-medium text-cocoa">{email}</span> to
                      confirm your slot for{" "}
                      <span className="font-medium text-cocoa">{concern}</span>.
                    </p>
                    <p className="mt-3 text-[11px] text-cocoa-muted/85">
                      For urgent scheduling, call{" "}
                      <a
                        href={CLINIC_CONTACT.phoneHref}
                        className="underline decoration-peach underline-offset-2"
                      >
                        {CLINIC_CONTACT.phoneDisplay}
                      </a>{" "}
                      during clinic hours ({CLINIC_CONTACT.hours}).
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setPhone("");
                        setEmail("");
                        setDate("");
                      }}
                      className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-cocoa underline decoration-peach underline-offset-4"
                    >
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="appt-name"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cocoa-muted"
                        >
                          Full Name
                        </label>
                        <input
                          id="appt-name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-2xl border border-cocoa/15 bg-cream-soft/80 px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-muted/55 focus:border-peach focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="appt-phone"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cocoa-muted"
                        >
                          Phone Number
                        </label>
                        <input
                          id="appt-phone"
                          name="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-2xl border border-cocoa/15 bg-cream-soft/80 px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-muted/55 focus:border-peach focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="appt-email"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cocoa-muted"
                        >
                          Email ID
                        </label>
                        <input
                          id="appt-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-2xl border border-cocoa/15 bg-cream-soft/80 px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-muted/55 focus:border-peach focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="appt-concern"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cocoa-muted"
                        >
                          Primary Concern
                        </label>
                        <select
                          id="appt-concern"
                          name="concern"
                          value={concern}
                          onChange={(e) => setConcern(e.target.value)}
                          className="w-full rounded-2xl border border-cocoa/15 bg-cream-soft/80 px-4 py-3 text-sm text-cocoa focus:border-peach focus:outline-none"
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

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="appt-branch"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cocoa-muted"
                        >
                          Preferred Branch
                        </label>
                        <select
                          id="appt-branch"
                          name="branch"
                          value={branch}
                          onChange={(e) => setBranch(e.target.value)}
                          className="w-full rounded-2xl border border-cocoa/15 bg-cream-soft/80 px-4 py-3 text-sm text-cocoa focus:border-peach focus:outline-none"
                        >
                          {CLINIC_BRANCHES.map((b) => (
                            <option key={b.id} value={b.name}>
                              {b.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="appt-date"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cocoa-muted"
                        >
                          Preferred Date
                        </label>
                        <input
                          id="appt-date"
                          name="date"
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-2xl border border-cocoa/15 bg-cream-soft/80 px-4 py-3 text-sm text-cocoa focus:border-peach focus:outline-none"
                        />
                      </div>
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-rose">
                        {error}
                      </p>
                    )}

                    <div className="pt-2">
                      <MagneticButton
                        type="submit"
                        variant="primary"
                        magnetic
                        disabled={submitting}
                        className="w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {submitting ? "Sending Request..." : "Request Appointment"}
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
