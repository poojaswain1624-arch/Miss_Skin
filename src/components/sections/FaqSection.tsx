"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/clinicData";
import { Reveal } from "@/components/ui/Reveal";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const { reducedMotion } = useMotionPreferences();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-x-clip bg-cream py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
            Layer 11 · Common Questions
          </p>
          <Reveal
            as="h2"
            variant="headline"
            text="Questions Patients Often Ask"
            className="mt-3 font-serif text-3xl font-normal text-cocoa sm:text-4xl lg:text-5xl"
          />
          <p id="faq-heading" className="sr-only">
            Frequently asked dermatology questions
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="glass-card overflow-hidden rounded-[1.5rem] transition-colors duration-500"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  data-cursor="expand"
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
                >
                  <span className="font-serif text-xl font-medium text-cocoa sm:text-2xl">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cocoa/20 text-cocoa transition-transform duration-700 ${
                      isOpen ? "rotate-45 border-peach bg-peach/15" : "rotate-0"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{
                        duration: reducedMotion ? 0.2 : 0.9,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-cocoa/10 px-6 pb-6 pt-4 text-sm leading-relaxed text-cocoa-muted sm:px-8 sm:text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
