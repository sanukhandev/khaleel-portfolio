# Application & Framework Architecture (`ARCHITECTURE.md`)

## 1. High-Level Architecture

The application is built on **Next.js (App Router)** with **React 19**, **TypeScript**, **Tailwind CSS v4**, **next-intl**, and **Framer Motion**.

```text
Request (/en/works, /ar/about, ...)
  │
  ▼
src/proxy.ts (next-intl locale routing middleware)
  │
  ▼
src/app/[locale]/layout.tsx (Fonts, <html lang dir>, NextIntlClientProvider, MotionProvider)
  │
  ├── Header (Navbar + LocaleSwitcher + Resume CTA)
  ├── <main> (Route Page — Server Component by default)
  └── Footer (Dark "Let's connect" CTA + Copyright + Social links)
```

---

## 2. Route Map (Mapped 1:1 to Figma Artboards)

| Route | Figma Artboard | Node ID | Purpose |
| --- | --- | --- | --- |
| `/[locale]` | `Home` | `115:3` | Hero + Showcase Collage, Client Marquee, Selected Works (4), Testimonials Carousel, More than a designer (01–03), Footer |
| `/[locale]/works` | `works` | `550:1112` | Full portfolio index (all 6 case studies in 2-col grid + category filter) |
| `/[locale]/works/[slug]` | 6 Case Study Artboards | `404:1276`, `417:8712`, `470:6997`, `470:8030`, `484:479`, `557:28502` | Dynamic case study page rendered from structured case-study data |
| `/[locale]/about` | `About me` | `340:10431` | Intro + Portrait, Client Strip, Design Philosophy, Career Journey, What I Bring, Tools I Use |
| `/[locale]/#contact` | Footer CTA (`Let's connect`) | `342:15856` | Smooth-scroll anchor to contact footer & interactive contact drawer/modal |

### Case Study Slugs

| Slug | Title | Client | Figma Node ID |
| --- | --- | --- | --- |
| `bourn-hall` | Bourn Hall Website | Bourn Hall Fertility Clinic | `557:28502` |
| `real-estate-community-app` | Real Estate Community App | Sobha Realty | `404:1276` |
| `dx-symposium` | DX Symposium | DX Symposium | `470:6997` |
| `nest-e-portal` | Nest E-Portal | Arada | `470:8030` |
| `etihad-po-management` | PO Management & Team Allocation | Etihad Airways | `417:8712` |
| `talent-hub` | Talent Hub | Enterprise HR Platform | `484:479` |

---

## 3. Directory Structure

```text
khaleel-portfolio/
├── AGENTS.md                        # Agent & developer rules
├── docs/
│   ├── BRANDING.md                  # Visual identity & design tokens
│   ├── ARCHITECTURE.md              # This file
│   ├── I18N.md                      # Multilingual & RTL architecture
│   ├── MOTION.md                    # Framer Motion system & choreography
│   └── ASSETS.md                    # Local asset inventory
├── public/
│   └── assets/
│       ├── hero/                    # Portrait + hero showcase collage
│       ├── icons/                   # Figma SVGs (arrows, quotes, dividers)
│       ├── clients/                 # Client brand logos
│       ├── projects/                # Case study cover thumbnails
│       ├── services/                # "More than a designer" imagery (01-03)
│       ├── testimonials/            # Leader avatars
│       ├── about/                   # Career company logos
│       ├── tools/                   # 12 design & AI tool icons
│       └── reference/               # Figma reference screenshot
├── src/
│   ├── proxy.ts                     # next-intl middleware
│   ├── i18n/
│   │   ├── routing.ts               # Supported locales ['en', 'ar'], defaultLocale 'en'
│   │   ├── navigation.ts            # Locale-aware Link, useRouter, usePathname
│   │   └── request.ts               # Server-side message loader
│   ├── messages/
│   │   ├── en.json                  # English copy (source of truth from Figma)
│   │   └── ar.json                  # Arabic copy (RTL)
│   ├── data/
│   │   ├── projects.ts              # 6 projects + case study metadata & assets
│   │   ├── experience.ts            # Career timeline (techcarrot, ULTS, Progbiz)
│   │   ├── testimonials.ts          # Client/leader testimonials
│   │   ├── services.ts              # "More than a designer" 01–03 items
│   │   └── tools.ts                 # 12 tool icons & metadata
│   ├── lib/
│   │   ├── cn.ts                    # Classname merge helper
│   │   └── motion.ts                # Shared Framer Motion variants & easing tokens
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx           # Persistent header (Khaleel + Dubai badge + Nav + Locale + Resume)
│   │   │   ├── Footer.tsx           # Dark "Let's connect" footer
│   │   │   └── LocaleSwitcher.tsx   # EN / AR toggle
│   │   ├── motion/
│   │   │   ├── MotionProvider.tsx   # <MotionConfig reducedMotion="user">
│   │   │   ├── FadeIn.tsx           # Subtle scroll-triggered reveal
│   │   │   └── StaggerGroup.tsx     # Staggered children container
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx      # Greeting + avatar + statement + collage
│   │   │   ├── ClientMarquee.tsx    # 7-logo marquee with edge fade masks
│   │   │   ├── SelectedWorks.tsx    # 2x2 featured grid + "See all works"
│   │   │   ├── TestimonialsSection.tsx # Carousel with progress indicator & arrows
│   │   │   └── ServicesSection.tsx  # "More than a designer" 01–03 editorial rows
│   │   └── ui/
│   │       ├── PillButton.tsx       # Rounded-full pill CTA (light & dark variants)
│   │       ├── ProjectCard.tsx      # Sharp-cornered project showcase card
│   │       ├── HairlineDivider.tsx  # 1px #DCE1EA section rule
│   │       └── ArrowIcon.tsx        # RTL-aware Figma arrow SVG wrapper
│   └── app/
│       ├── globals.css              # Tailwind CSS v4 @theme tokens & utilities
│       ├── layout.tsx               # Root pass-through layout
│       └── [locale]/
│           ├── layout.tsx           # Locale HTML shell, fonts, providers, Navbar & Footer
│           ├── page.tsx             # Home page
│           ├── works/
│           │   ├── page.tsx         # All works page
│           │   └── [slug]/
│           │       └── page.tsx     # Case study detail template
│           └── about/
│               └── page.tsx         # About me page
```

---

## 4. Component Boundary Strategy

- **Server Components:** `app/[locale]/page.tsx`, `app/[locale]/about/page.tsx`, `app/[locale]/works/page.tsx`, `app/[locale]/works/[slug]/page.tsx`, `HairlineDivider`, `ArrowIcon`.
- **Client Components (`'use client'`):**
  - `MotionProvider`, `FadeIn`, `StaggerGroup` (Framer Motion runtime)
  - `Navbar` (active route highlighting, mobile menu drawer, sticky blur on scroll)
  - `LocaleSwitcher` (`usePathname` / `useRouter` from `@/i18n/navigation`)
  - `TestimonialsSection` (interactive carousel index, keyboard/button prev-next, animated progress bar)
  - `ClientMarquee` (infinite CSS/Framer marquee with pause-on-hover)

---

## 5. Performance & SEO Architecture

- **Static Generation (`generateStaticParams`):** Pre-render all `[locale]` routes and `[slug]` case studies at build time.
- **Metadata (`generateMetadata`):** Localized `<title>`, `<meta name="description">`, OpenGraph tags, and `alternates.languages` (`en`, `ar`) per page.
- **Image Optimization:** Use `next/image` with explicit dimensions/aspect ratios and `priority` on above-the-fold hero portrait & collage.
- **Tailwind CSS v4 Fast-Track:** Zero runtime CSS-in-JS; all design tokens compiled natively via `@theme` in `src/app/globals.css`.
