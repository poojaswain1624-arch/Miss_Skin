"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { BLOG_ARTICLES, BlogArticle, CLINIC_CONTACT } from "@/data/clinicData";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { Reveal } from "@/components/ui/Reveal";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

export function BlogLibrarySection() {
  const [selected, setSelected] = useState<BlogArticle | null>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section
      id="library"
      aria-labelledby="library-heading"
      className="relative overflow-x-clip bg-cream py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-cocoa-muted">
            Layer 09 · Patient Education
          </p>
          <Reveal
            as="h2"
            variant="headline"
            text="Skin Health Library"
            className="mt-3 font-serif text-3xl font-normal leading-[1.15] text-cocoa sm:text-4xl lg:text-5xl"
          />
          <p
            id="library-heading"
            className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base"
          >
            Educational guides reviewed by our clinical team to help you
            understand common skin concerns before your visit.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {BLOG_ARTICLES.map((article, idx) => {
            const thumb = IMAGE_ASSETS[article.imageKey];
            return (
              <Reveal
                key={article.id}
                variant="cardRise"
                delay={idx * 0.12}
                className="group glass-card flex flex-col overflow-hidden rounded-[1.75rem]"
              >
                {/* Capped thumbnail container (never stretched full-bleed) */}
                <div className="flex h-44 w-full shrink-0 items-center justify-center bg-gradient-to-br from-cream to-sand/70 p-3 overflow-hidden">
                  <div className="relative h-full w-full max-w-[280px] overflow-hidden rounded-2xl border border-cocoa/10">
                    {thumb?.available && thumb.src ? (
                      <Image
                        src={thumb.src}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 280px, 260px"
                        placeholder="blur"
                        blurDataURL={thumb.blurDataURL}
                        data-reveal-image
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cream to-sand">
                        <span className="h-16 w-16 rounded-full border border-peach/50 bg-cream/60 shadow-lens" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-cocoa-muted">
                      <span className="text-peach">{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-3 line-clamp-2 font-serif text-xl font-medium leading-snug text-cocoa">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-cocoa-muted">
                      {article.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(article)}
                    data-cursor="expand"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-cocoa transition-colors hover:text-peach"
                  >
                    Read Guide
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Article Modal (z-[80]) — opaque surface + crisp transform/opacity transition prevents mobile bleed-through */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-cocoa-deep/80 p-4 sm:p-8"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-2xl overflow-hidden rounded-[2rem] border border-cocoa/15 bg-[#FBF5EC] p-6 shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close article"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 bg-cream-soft text-cocoa hover:bg-cocoa hover:text-cream"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="pr-12 text-[11px] font-medium uppercase tracking-[0.2em] text-peach">
                {selected.category} · {selected.readTime}
              </p>
              <h3
                id="blog-modal-title"
                className="mt-3 pr-10 font-serif text-3xl font-normal leading-tight text-cocoa"
              >
                {selected.title}
              </h3>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-cocoa-muted sm:text-base">
                {selected.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <p className="mt-6 border-t border-cocoa/10 pt-4 text-xs text-cocoa-muted">
                Educational overview only. {CLINIC_CONTACT.disclaimer}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
