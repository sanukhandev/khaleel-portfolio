# AGENTS.md — Khaleel Rahman Portfolio (`khaleel-portfolio`)

> Authoritative engineering and design-fidelity guide for AI agents and developers working on this repository.

## 1. Project Overview

Personal branding & portfolio web application for **Khaleel Rahman** — Digital Designer (UI/UX, Enterprise Web & Mobile, Branding, Editorial & Event Design), based in Dubai, UAE.

- **Figma Source of Truth:** [Personal Branding — Portfolio Website](https://www.figma.com/design/1VEJ7nv0tjH9X67gLcUtRj/Personal-Branding?node-id=110-406) (`fileKey: 1VEJ7nv0tjH9X67gLcUtRj`, `pageId: 110:406`)
- **Reference Screens (9 Figma Artboards @ 1920px):**
  1. `Home` (`115:3`)
  2. `About me` (`340:10431`)
  3. `works` (`550:1112`)
  4. `Real Estate Community App` — Sobha Realty (`404:1276`)
  5. `Etihad Po Managment` (`417:8712`)
  6. `DX` — DX Symposium (`470:6997`)
  7. `Arada Nest e portel` (`470:8030`)
  8. `Talent Hub` (`484:479`)
  9. `Bournhall` — Bourn Hall Website (`557:28502`)

---

## 2. Tech Stack (Locked)

| Layer | Technology | Notes |
| --- | --- | --- |
| Framework | **Next.js (Latest, App Router)** | React 19, TypeScript strict mode, `src/` directory |
| Styling | **Tailwind CSS v4** (`@theme` tokens in `src/app/globals.css`) | Fast-track utility-first workflow with semantic design tokens |
| Internationalization | **next-intl** | Locale-prefixed App Router (`/[locale]/...`), `en` (LTR default) + `ar` (RTL), extensible |
| Animations | **framer-motion** | Subtle, restrained editorial motion; `<MotionConfig reducedMotion="user">` |
| Fonts | **`next/font/google`** | `Bricolage_Grotesque`, `Manrope`, `Inter`, `IBM_Plex_Sans_Arabic` |
| Icons & Media | Local Figma SVGs & PNGs in `public/assets/` | **Never** reference temporary `figma.com/api/mcp/asset/...` URLs |

---

## 3. Essential Commands

```bash
npm run dev          # Start Next.js dev server (Turbopack)
npm run build        # Production build (must pass with 0 TypeScript/ESLint errors)
npm run start        # Run production server locally
npm run lint         # ESLint check
npx tsc --noEmit     # Strict TypeScript verification
```

---

## 4. Non-Negotiable Rules for Agents

### 4.1 Design Fidelity
- Match the Figma artboards (`docs/BRANDING.md` and `public/assets/reference/home-figma-reference.png`) for typography, color, spacing rhythm, and layout hierarchy.
- Translate Figma's fixed `1920px` artboards into responsive fluid layouts (`max-w-[1920px] mx-auto`) with `px-6 md:px-10 xl:px-[54px]` outer gutters and `max-w-[1520px]` editorial containers on About & Case Study pages.
- Never replace exact Figma tokens with arbitrary Tailwind colors (e.g., use `text-ink`, `text-muted`, `border-hairline`, `bg-surface-blush`, `bg-surface-dark`).

### 4.2 Internationalization (i18n) & RTL
- **Zero hardcoded UI strings** in components. Every user-visible label, heading, paragraph, alt text, and metadata string must live in `src/messages/{locale}.json`.
- Always use CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`, `start-*`, `end-*`) instead of `ml-*`/`mr-*`/`pl-*`/`pr-*`/`left-*`/`right-*` so Arabic (`dir="rtl"`) mirrors cleanly.
- Directional icons (e.g., `ArrowRight`) must flip in RTL (`rtl:rotate-180`).
- Use `Link`, `useRouter`, and `usePathname` from `@/i18n/navigation` — never raw `next/link` for internal routes.

### 4.3 Subtle Framer Motion
- Follow `docs/MOTION.md`. Keep animations **subtle, refined, and editorial** — no bouncy/springy gimmicks or heavy parallax that obscures text.
- Always animate GPU-composited properties only (`opacity`, `transform`).
- Every scroll-triggered reveal must use `viewport={{ once: true, amount: 0.2 }}`.
- Respect `prefers-reduced-motion` globally via `<MotionConfig reducedMotion="user">` in `MotionProvider`.

### 4.4 Assets
- All static assets live under `public/assets/` and are cataloged in `docs/ASSETS.md`.
- Never inline temporary Figma CDN URLs.
- Preserve SVG aspect ratios and never force `w-full h-full` onto icons without an explicit sized wrapper (`size-6`, `w-[77px] h-[55px]`, etc.).

### 4.5 Server vs. Client Components
- Default to **React Server Components** (`page.tsx`, `layout.tsx`, static sections).
- Add `'use client'` **only** to leaf interactive/animated components (`Navbar`, `LocaleSwitcher`, `TestimonialsCarousel`, `MotionPrimitives`, `ContactModal`).

---

## 5. Documentation Map

Read the relevant doc before implementing any feature:
- `docs/BRANDING.md` — Complete visual identity, typography scale, color tokens, spacing, and Tailwind v4 `@theme` map.
- `docs/ARCHITECTURE.md` — App Router routes, component tree, Figma node-ID cross-reference, and TypeScript data models.
- `docs/I18N.md` — `next-intl` configuration, translation key namespaces, RTL guidelines, and adding new locales.
- `docs/MOTION.md` — Framer Motion presets, easing curves, choreography per section, and accessibility rules.
- `docs/ASSETS.md` — Full inventory of downloaded assets in `public/assets/`.

---

## 6. Definition of Done (DoD)

Before marking any task complete:
1. `npx tsc --noEmit` passes with zero errors.
2. `npm run build` succeeds cleanly for all locales (`en`, `ar`).
3. Both `/en` (LTR) and `/ar` (RTL) render without horizontal overflow or broken layouts.
4. No temporary Figma URLs remain anywhere in `src/` or `public/`.
5. Animations remain smooth and respect `prefers-reduced-motion`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
