# Brand Identity & Design System (`BRANDING.md`)

> Extracted directly from Figma file `Personal-Branding` (`1VEJ7nv0tjH9X67gLcUtRj`, page `110:406` — **Portfolio Website**).

---

## 1. Brand Essence

- **Designer:** Khaleel Rahman
- **Wordmark:** `Khaleel`
- **Role:** Digital Designer / UI/UX Designer
- **Location:** Dubai, UAE (`Based in Dubai 🇦🇪` with live availability dot)
- **Positioning:** *"I'm a Digital Designer creating intuitive experiences and thoughtful visuals."*
- **Visual Direction:** Swiss-editorial minimalism — expansive pure white canvas (`#FFFFFF`), high-contrast pure black typography (`#000000` / `#0D0D0D`), crisp hairline dividers (`#DCE1EA`), generous whitespace (`100px–150px` vertical rhythm), punctuated by deep charcoal/black dark-mode blocks (Testimonials & Footer) and a soft blush accent surface (`#FFF7F7`) for editorial highlights.

---

## 2. Typography System

Loaded via `next/font/google` in `src/app/[locale]/layout.tsx` and mapped to Tailwind CSS v4 `@theme` variables.

| Role | Font Family | Weights | CSS Variable | Usage |
| --- | --- | --- | --- | --- |
| **Brand Wordmark** | `Bricolage Grotesque` | 700 (Bold) | `--font-brand` | Navbar `Khaleel` wordmark |
| **Display & Headings** | `Manrope` | 400, 500, 600, 700 | `--font-display` | Hero H1, Section H2, Card Titles, Nav links, Buttons, Big Numerals (`01–03`) |
| **Body & Editorial** | `Inter` | 400, 500, 600 | `--font-sans` | Sub-headlines, Body paragraphs, Case Study copy, Tags, Testimonials |
| **Arabic / RTL Pairing** | `IBM Plex Sans Arabic` | 400, 500, 600, 700 | `--font-arabic` | Automatic primary font when `dir="rtl"` (`lang="ar"`) |

### Exact Figma Type Scale

| Token / Usage | Font | Size (Desktop) | Responsive Clamp | Line Height | Letter Spacing | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `wordmark` | Bricolage Grotesque | `28px` (`27.91px`) | `24px–28px` | `39px` | `-1.12px` | `700` |
| `hero-greeting` | Manrope | `80px` | `clamp(2.75rem, 5vw, 5rem)` | `88px` (`1.1`) | `-2.48px` | `500` |
| `hero-statement` | Inter | `62px` | `clamp(2rem, 3.8vw, 3.875rem)` | `75px` (`1.21`) | `-2.48px` | `400` |
| `section-title` | Manrope | `62px` | `clamp(2.25rem, 3.5vw, 3.875rem)` | `64px–70px` | `-0.64px` / `-2.48px` | `400` |
| `numeral-lg` | Manrope | `48px` | `clamp(2rem, 3vw, 3rem)` | `54px` | `-0.64px` | `600` |
| `footer-lead` | Inter | `32px` | `clamp(1.375rem, 2.2vw, 2rem)` | `42px` | `-0.64px` | `400` |
| `card-title` / `lead` | Manrope / Inter | `24px` | `clamp(1.25rem, 1.5vw, 1.5rem)` | `32px–40px` | `-0.64px` | `600` / `400` |
| `body-lg` | Inter | `18px` | `16px–18px` | `28px–32px` | `-0.64px` | `400` |
| `nav-link` / `cta` | Manrope | `16px` | `15px–16px` | `22px` | `-0.64px` | `500` / `700` |
| `badge-location` | Manrope | `15.7px` | `14px–16px` | `22px` | `-0.64px` | `500` |

---

## 3. Color Palette & Tokens

### Core Portfolio Tokens

| Semantic Token | Hex / Value | Tailwind Utility | Usage |
| --- | --- | --- | --- |
| `--color-canvas` | `#FFFFFF` | `bg-canvas` | Global page background |
| `--color-surface-blush` | `#FFF7F7` | `bg-surface-blush` | About page "What I Bring" editorial cards |
| `--color-surface-dark` | `#000000` | `bg-surface-dark` | Global Footer section |
| `--color-surface-card-dark` | `linear-gradient(218.67deg, #2D2D2D 10.04%, #000000 130.24%)` | `.bg-testimonial-card` | Testimonials cards |
| `--color-ink` | `#0D0D0D` | `text-ink` | Primary headings, navbar links, wordmark |
| `--color-ink-pure` | `#000000` | `text-black` | High-contrast titles & hero emphasis |
| `--color-ink-muted-heading` | `#919191` | `text-ink-muted` | Secondary hero & about display text |
| `--color-ink-body` | `#737373` | `text-ink-body` | Body paragraphs, career dates, footer social links |
| `--color-ink-subtle` | `#BFBFBF` | `text-ink-subtle` | Location badge (`Based in Dubai 🇦🇪`) |
| `--color-ink-on-dark-muted` | `#B4B4B4` | `text-on-dark-muted` | Testimonial role subtitle (`Head of Design`) |
| `--color-border-hairline` | `#DCE1EA` | `border-hairline` | Pill buttons, horizontal dividers, career logo frames |
| `--color-border-card-dark` | `#8C7C7C` | `border-card-dark` | Testimonial card 1px stroke |
| `--color-border-footer` | `#7676768F` | `border-footer-divider` | Footer bottom bar top border |
| `--color-status-live` | `#21D978` | `bg-status-live` | Availability indicator dot beside Dubai badge |
| `--color-brand-crimson` | `#AF0014` | `bg-brand-crimson` | Hero statement highlight badge (`Digital Designer`) |
| `--color-project-indigo` | `#292C6B` | `bg-project-indigo` | Backdrop fill for Bourn Hall & DX Symposium cards |

### Case Study Client Brand Accents (from Figma Variables)

Used strictly inside each corresponding Case Study detail page (`/works/[slug]`):

| Case Study | Tokens |
| --- | --- |
| **Etihad PO Management** | Gold `#B08747`, Dark Blue `#263A46`, Light Blue `#3B6277`, Dune `#2E4755`, Saadiyat `#00A1B2`, Qasr Tone `#FDF9EF`, Light Grey `#F1F1F1` |
| **Arada Nest E-Portal** | Dark Blue `#0F233C`, Pink `#E6325A`, Border Grey `#D5D8DC` |
| **Sobha Realty** | Neutral editorial monochrome + live app accent |
| **Bourn Hall / DX Symposium** | Deep Indigo `#292C6B` |

---

## 4. Layout Grid, Spacing & Radii

- **Artboard Reference Width:** `1920px`
- **Fluid Page Container:** `max-w-[1920px] mx-auto px-6 md:px-10 xl:px-[54px]`
- **Editorial Narrow Container (About & Case Study):** `max-w-[1520px] mx-auto px-6 md:px-12 xl:px-[200px]`
- **Case Study Overview Split:** `max-w-[1220px] mx-auto` (matches `px-[350px]` on 1920px)
- **Vertical Section Rhythm:** `gap-20 lg:gap-[100px] xl:gap-[150px]`
- **Selected Works Grid:** 2 columns on `md+` (`grid-cols-1 md:grid-cols-2 gap-x-[39px] gap-y-16 lg:gap-y-[100px]`), aspect ratio `~886 / 632` (`aspect-[7/5]`).
- **Border Radii:**
  - Pill CTA (`Resume`, `Get in touch`): `rounded-full` (`9999px` / `34px`)
  - Hero Avatar Portrait: `rounded-[17.6px]` (`size-[72px] md:size-[96px]`)
  - Career Logo Frame: `rounded-[8px]` (`w-[75px] h-[64px]`)
  - Case Study Secondary Button (`View on Live App`): `rounded-[4px]`
  - Project & Editorial Cards: `rounded-none` (sharp editorial corners — do **not** round project thumbnails!)

---

## 5. Interactive States & Micro-Polish

- **Nav Links:** Subtle opacity transition + bottom hairline underline reveal on hover/active route.
- **Resume / Get in touch Pill Buttons:** Border `#DCE1EA`, subtle background inversion on hover (light mode: `hover:bg-ink hover:text-white`; dark mode: `hover:bg-white hover:text-black`), arrow nudges `4px` inline-end (`group-hover:translate-x-1 rtl:group-hover:-translate-x-1`).
- **Project Cards:** Subtle image scale (`scale-[1.03]`, `700ms cubic-bezier(0.22, 1, 0.36, 1)`) inside an `overflow-hidden` frame; title shifts subtly.
- **Availability Dot:** Soft radial pulse ring around `#21D978` dot.
- **Client Logo Marquee:** Infinite seamless horizontal marquee with `86px` white edge fade masks on both sides, pausing smoothly on hover.
