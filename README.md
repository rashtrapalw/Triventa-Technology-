# Triventa Technologies — Next.js Site

Migrated from a Framer-exported static site into a clean Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion codebase, preserving the original's layout, animation language (staggered fade/blur-ups, scroll-reveal cards, infinite ticker, animated navbar), and visual system (rounded cards, dark accent panels, orange accent color).

## Stack
- Next.js App Router, TypeScript
- Tailwind CSS v4
- Framer Motion (`framer-motion`)
- lucide-react icons

## Structure
- `app/layout.tsx`, `app/page.tsx` — root shell and page composition
- `app/globals.css` — design tokens (colors, fonts) as CSS variables + Tailwind `@theme`
- `components/` — Header, Hero, Marquee (ticker), Services, WhyUs, Featured, CTA, Contact, Footer
- `components/ui/` — Button, Eyebrow (shared building blocks)
- `lib/data.ts` — all page copy/content in one place

## Fonts
This build uses system font fallbacks (`Space Grotesk`/`Poppins`/system-ui for display, `Inter`/system-ui for body) because the build sandbox has no access to `fonts.googleapis.com`. To use the real Google Fonts, restore in `app/layout.tsx`:

```ts
import { Inter, Space_Grotesk } from "next/font/google";
```

and wire the `--font-inter` / `--font-space-grotesk` variables back into `globals.css` — this requires outbound network access during `next build`.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm run start
```
