# Misskin — "The Depth of Skin"

A motion-first, editorial dermatology and aesthetic clinic website for **Misskin** (Miss Skin Clinic Bangalore), built with Next.js App Router, Tailwind CSS, GSAP ScrollTrigger, Lenis smooth scroll, and Framer Motion.

## Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS (`tailwind.config.ts` with custom palette & `Cormorant Garamond` / `DM Sans` fonts)
- **Motion**: GSAP + ScrollTrigger (pinned depth journey, self-drawing timeline, decelerating counters, closing lens), Lenis smooth scroll, Framer Motion (concern ring, modals, 0.9s FAQ accordion, appointment lens-to-checkmark)
- **Accessibility**: Semantic landmarks, skip-to-content link, keyboard-navigable tabs/modals/lens, `prefers-reduced-motion` fallback (replaces scroll-jacking and complex motion with simple fades)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> Note: On Windows PowerShell where script execution policy restricts `.ps1` shims, run `npm.cmd run dev` or `npm.cmd run build`.

## Image Optimization Pipeline

All images live locally under `public/images/` (zero hotlinking):
- `public/images/hero/`: 4 depth layers cropped to remove corner watermarks and exported in `.webp`, `.avif`, and `.png`
- `public/images/{brand,clinic,treatments,testimonials,blog}/`: assets downloaded from `misskin.in/wp-content/uploads/` and optimized locally with `sharp`
- Base64 `blurDataURL` metadata is generated in `src/data/imagePlaceholders.ts` via `scripts/prepare-images.mjs`

## GSAP Depth-Journey Scroll Map (`src/components/sections/DepthJourneyHero.tsx`)

- `0.00 – 0.14`: Initial surface portrait holds while left-45% headline copy gently fades
- `0.08 – 0.34`: Camera pushes into cheek region (`01-portrait`) and cross-dissolves into `02-cheek-lens` (*Surface Lens · 0.2 mm*)
- `0.36 – 0.62`: Camera pushes into the cheek glass magnifier (`scale 1 -> 3.5`) and cross-dissolves into `03-skin-texture` (*Texture · 0.6 mm*)
- `0.64 – 0.88`: Camera pushes into texture magnifier (`scale 1 -> 3.5`) and cross-dissolves into `04-collagen` (*Dermis · 1.8 mm*)
- `0.88 – 1.00`: Gentle deep-dermis drift transitioning into the body layers; the closing footer eases back to `01-portrait`

## Deploy on Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`, output `.next`).
4. Click **Deploy**.
