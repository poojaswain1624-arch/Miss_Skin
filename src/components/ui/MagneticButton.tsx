"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useMotionPreferences } from "@/components/motion/SmoothScrollProvider";

interface BaseProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark";
  magnetic?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  "aria-label"?: string;
}

type ButtonProps = BaseProps &
  (
    | { href: string; type?: never; disabled?: never }
    | { href?: never; type?: "button" | "submit" | "reset"; disabled?: boolean }
  );

export function MagneticButton({
  children,
  className = "",
  variant = "primary",
  magnetic = false,
  href,
  onClick,
  type = "button",
  disabled = false,
  ...rest
}: ButtonProps) {
  const wrapRef = useRef<HTMLElement | null>(null);
  const [fillOrigin, setFillOrigin] = useState({ x: 50, y: 50, active: false });
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { reducedMotion } = useMotionPreferences();

  const updateOrigin = (e: React.MouseEvent) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setFillOrigin({ x, y, active: true });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!magnetic || reducedMotion) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 5;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 4;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setFillOrigin((prev) => ({ ...prev, active: false }));
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    "relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-[0.04em] transition-colors duration-700 select-none";

  const variantStyles =
    variant === "primary"
      ? "bg-cocoa text-cream border border-cocoa hover:text-cocoa"
      : variant === "dark"
        ? "bg-peach text-cocoa-deep border border-peach hover:text-cream"
        : "bg-transparent text-cocoa border border-cocoa/30 hover:border-cocoa hover:text-cream";

  const liquidBg =
    variant === "primary"
      ? "bg-peach"
      : variant === "dark"
        ? "bg-cocoa-deep"
        : "bg-cocoa";

  const style: React.CSSProperties = {
    transform:
      magnetic && !reducedMotion
        ? `translate3d(${offset.x}px, ${offset.y}px, 0)`
        : undefined,
    transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
  };

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full ${liquidBg}`}
        style={{
          clipPath: fillOrigin.active
            ? `circle(150% at ${fillOrigin.x}% ${fillOrigin.y}%)`
            : `circle(0% at ${fillOrigin.x}% ${fillOrigin.y}%)`,
          transition: reducedMotion
            ? "none"
            : "clip-path 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a
          ref={wrapRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          data-cursor="expand"
          onMouseEnter={updateOrigin}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={onClick}
          style={style}
          className={`${baseStyles} ${variantStyles} ${className}`}
          {...rest}
        >
          {innerContent}
        </a>
      );
    }

    return (
      <Link
        ref={wrapRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        data-cursor="expand"
        onMouseEnter={updateOrigin}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={style}
        className={`${baseStyles} ${variantStyles} ${className}`}
        {...rest}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      ref={wrapRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      data-cursor="expand"
      onMouseEnter={updateOrigin}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={style}
      className={`${baseStyles} ${variantStyles} disabled:opacity-50 ${className}`}
      {...rest}
    >
      {innerContent}
    </button>
  );
}
