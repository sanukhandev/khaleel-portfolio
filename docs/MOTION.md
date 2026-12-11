# Subtle Motion Language (`MOTION.md`)

> Powered by **Framer Motion**. Motion on this portfolio is **quiet, architectural, and deliberate** — inspired by Swiss editorial print turning into digital space. Never bouncy, never distracting.

---

## 1. Core Principles

1. **Restraint First:** Default travel distance is subtle (`y: 16px` to `24px`), duration `0.55s–0.75s`, no elastic overshoot.
2. **GPU-Only Properties:** Animate exclusively `opacity` and `transform` (`translate`, `scale`). Never animate `width`, `height`, `top`, `left`, or `box-shadow` in hot loops.
3. **One-Shot Reveals:** All scroll reveals use `viewport={{ once: true, amount: 0.2 }}` so content never flickers on scroll-up.
4. **Accessibility Built-In:** `src/components/motion/MotionProvider.tsx` wraps the app in `<MotionConfig reducedMotion="user">`. Users with OS-level reduced motion see instant opacity transitions without spatial shift.

---

## 2. Motion Tokens (`src/lib/motion.ts`)

| Token | Value | Usage |
| --- | --- | --- |
| `EASE_EDITORIAL` | `[0.22, 1, 0.36, 1]` | Primary smooth deceleration curve |
| `EASE_SUBTLE` | `[0.25, 0.1, 0.25, 1]` | Hover states, button transitions |
| `DURATION_FAST` | `0.25s` | Micro-interactions (hover arrow nudge, nav underline) |
| `DURATION_BASE` | `0.6s` | Section headings, body paragraphs, cards |
| `DURATION_SLOW` | `0.85s` | Hero collage entrance, project image hover scale |
| `STAGGER_TIGHT` | `0.06s` | Nav items, tool icons, metadata rows |
| `STAGGER_SECTION` | `0.12s` | Project grid cards, "More than a designer" rows |

---

## 3. Section Choreography Map

| Section | Element | Animation |
| --- | --- | --- |
| **Navbar** | Header bar | Subtle fade-down on initial mount (`y: -8 → 0`, `0.45s`); sticky translucent backdrop on scroll |
| **Hero** | Greeting + Portrait + Statement | Staggered `FadeIn` (`0s`, `0.08s`, `0.16s`, `y: 18 → 0`) |
| **Hero** | UI Showcase Collage | Gentle scale + fade (`scale: 0.985 → 1`, `y: 24 → 0`, `0.85s`) |
| **Clients** | 7-Logo Strip | Smooth infinite linear marquee (`35s`), pauses on hover |
| **Selected Works** | 2-Column Project Cards | Staggered `FadeIn` on scroll; image gently scales `1 → 1.03` on hover (`0.7s`) |
| **Testimonials** | Carousel Cards & Progress Bar | `AnimatePresence` horizontal slide + opacity fade (`0.4s`); smooth progress bar fill |
| **Services (01–03)** | Editorial Rows | Sequential `FadeIn` per row; subtle thumbnail zoom on row hover |
| **About** | Career Journey & What I Bring | Calm vertical stagger (`0.1s`) + 12 tool icons grid micro-lift (`y: -3px` on hover) |
| **Footer** | "Let's connect" | Gentle reveal on viewport entry; pill button arrow glides `4px` inline-end on hover |
