"use client";

import React from "react";

const PARTICLES = [
  { id: 1, left: "8%", top: "18%", size: 4, depth: "a", duration: "24s", delay: "0s" },
  { id: 2, left: "22%", top: "64%", size: 7, depth: "b", duration: "31s", delay: "-6s" },
  { id: 3, left: "36%", top: "28%", size: 3, depth: "c", duration: "38s", delay: "-11s" },
  { id: 4, left: "54%", top: "74%", size: 6, depth: "a", duration: "27s", delay: "-4s" },
  { id: 5, left: "68%", top: "22%", size: 5, depth: "b", duration: "34s", delay: "-15s" },
  { id: 6, left: "82%", top: "52%", size: 8, depth: "c", duration: "40s", delay: "-8s" },
  { id: 7, left: "91%", top: "30%", size: 4, depth: "a", duration: "22s", delay: "-12s" },
  { id: 8, left: "14%", top: "86%", size: 5, depth: "c", duration: "36s", delay: "-19s" },
  { id: 9, left: "46%", top: "44%", size: 3, depth: "b", duration: "29s", delay: "-3s" },
  { id: 10, left: "73%", top: "84%", size: 6, depth: "a", duration: "25s", delay: "-9s" },
];

export function FloatingParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="particle-drift absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background:
              p.depth === "b"
                ? "radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(217,143,107,0.22) 70%, transparent 100%)"
                : "radial-gradient(circle, rgba(217,143,107,0.36) 0%, rgba(201,128,122,0.12) 70%, transparent 100%)",
            animation: `float-drift-${p.depth} ${p.duration} ease-in-out ${p.delay} infinite`,
            willChange: "transform, opacity",
          }}
        />
      ))}
    </div>
  );
}
