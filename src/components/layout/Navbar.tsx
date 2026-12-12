"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { IMAGE_ASSETS } from "@/data/imagePlaceholders";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Visit", href: "/#visit" },
  { label: "Clinics", href: "/#clinics" },
  { label: "Library", href: "/#library" },
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      if (y > 140 && y > lastY + 8) {
        setHidden(true);
        setMobileOpen(false);
      } else if (y < lastY - 6 || y <= 80) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logo = IMAGE_ASSETS.logo;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-transform duration-700 ease-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-10">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-700 sm:px-6 ${
            scrolled
              ? "glass-card shadow-glass"
              : "bg-cream/65 backdrop-blur-md border border-cocoa/10"
          }`}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full pr-2 text-cocoa focus-visible:outline-peach"
          >
            {logo.available && logo.src ? (
              <span className="relative h-9 w-20 shrink-0 overflow-hidden">
                <Image
                  src={logo.src}
                  alt="Misskin Clinic"
                  fill
                  sizes="80px"
                  className="object-contain object-left"
                />
              </span>
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cocoa/20 bg-cream-soft font-serif text-sm font-semibold">
                M
              </span>
            )}
            <span className="hidden sm:flex flex-col leading-none border-l border-cocoa/15 pl-2.5">
              <span className="font-serif text-lg font-medium tracking-[0.08em] text-cocoa">
                MISSKIN
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-cocoa-muted">
                Dermatology · Bangalore
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-cocoa/85 transition-colors duration-500 hover:text-cocoa"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <MagneticButton
                href="/#appointment"
                variant="primary"
                className="!px-5 !py-2.5 !text-xs"
              >
                Book Consultation
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 bg-cream-soft/80 text-cocoa lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="glass-card mt-2 rounded-3xl p-5 lg:hidden">
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-2 text-base font-medium text-cocoa hover:bg-sand/40"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-cocoa/10">
              <MagneticButton
                href="/#appointment"
                variant="primary"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Book Consultation
              </MagneticButton>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
