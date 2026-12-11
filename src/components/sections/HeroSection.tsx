"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE_EDITORIAL } from "@/lib/motion";

const EASE_BLOSSOM: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HERO_CARDS = [
  {
    id: "dx",
    href: "/works/dx-symposium",
    src: "/assets/hero/cards/hero-dx.png",
    alt: "DX Symposium",
    style: { left: "1%", top: "6%", width: "24.8%" },
    zClass: "z-10 hover:z-40",
    rotate: -9,
    initial: { opacity: 0, x: 180, y: 120, rotate: 0, scale: 0.74 },
    delay: 0.46,
  },
  {
    id: "etihad",
    href: "/works/etihad-po-management",
    src: "/assets/hero/cards/hero-etihad.png",
    alt: "Etihad PO Management",
    style: { left: "17.5%", top: "14%", width: "24.8%" },
    zClass: "z-20 hover:z-40",
    rotate: -6,
    initial: { opacity: 0, x: 95, y: 105, rotate: 0, scale: 0.8 },
    delay: 0.34,
  },
  {
    id: "sobha",
    href: "/works/real-estate-community-app",
    src: "/assets/hero/cards/hero-sobha.jpg",
    alt: "Sobha Realty Community App",
    style: { left: "37.6%", top: "24%", width: "24.8%" },
    zClass: "z-30 hover:z-40",
    rotate: 0,
    initial: { opacity: 0, x: 0, y: 90, rotate: 0, scale: 0.84 },
    delay: 0.22,
  },
  {
    id: "talent",
    href: "/works/talent-hub",
    src: "/assets/hero/cards/hero-talent.png",
    alt: "Talent Hub",
    style: { left: "57.7%", top: "14%", width: "24.8%" },
    zClass: "z-20 hover:z-40",
    rotate: 6,
    initial: { opacity: 0, x: -95, y: 105, rotate: 0, scale: 0.8 },
    delay: 0.34,
  },
  {
    id: "nest",
    href: "/works/nest-e-portal",
    src: "/assets/hero/cards/hero-nest.png",
    alt: "Arada Nest E-Portal",
    style: { left: "74.2%", top: "6%", width: "24.8%" },
    zClass: "z-10 hover:z-40",
    rotate: 9,
    initial: { opacity: 0, x: -180, y: 120, rotate: 0, scale: 0.74 },
    delay: 0.46,
  },
] as const;

function SubtleWordReveal({
  text,
  delayStart = 0,
  stagger = 0.04,
  className,
}: {
  text: string;
  delayStart?: number;
  stagger?: number;
  className?: string;
}) {
  const words = text.trim().split(/\s+/);

  return (
    <>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-baseline pb-[0.12em] -mb-[0.12em] me-[0.22em] last:me-0"
        >
          <motion.span
            className={`inline-block ${className ?? ""}`}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: delayStart + idx * stagger,
              ease: EASE_EDITORIAL,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </>
  );
}

function StaticWords({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const words = text.trim().split(/\s+/);

  return (
    <>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-baseline pb-[0.12em] -mb-[0.12em] me-[0.22em] last:me-0"
        >
          <span className={`inline-block ${className ?? ""}`}>{word}</span>
        </span>
      ))}
    </>
  );
}

interface ClipBox {
  collapsed: string;
  expanded: string;
  cardLeft: number;
  cardTop: number;
  cardWidth: number;
  cardHeight: number;
}

export function HeroSection() {
  const t = useTranslations("Home.Hero");
  const [avatarExpanded, setAvatarExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const avatarSlotRef = useRef<HTMLDivElement>(null);
  const [clipBox, setClipBox] = useState<ClipBox | null>(null);

  const greetingText = t("greeting");
  const startText = t("statementStart").trim();
  const highlightText = t("statementHighlight").trim();
  const endText = t("statementEnd").trim();

  const startWordCount = startText ? startText.split(/\s+/).length : 0;
  const highlightWordCount = highlightText
    ? highlightText.split(/\s+/).length
    : 0;

  const statementBaseDelay = 0.25;
  const wordStagger = 0.04;
  const highlightDelay = statementBaseDelay + startWordCount * wordStagger;
  const endDelay = highlightDelay + highlightWordCount * wordStagger;

  const measureClipBox = () => {
    const section = sectionRef.current;
    const slot = avatarSlotRef.current;
    if (!section || !slot) return;

    const sRect = section.getBoundingClientRect();
    const aRect = slot.getBoundingClientRect();

    const slotTop = Math.max(0, aRect.top - sRect.top);
    const slotLeft = Math.max(0, aRect.left - sRect.left);
    const slotRight = Math.max(0, sRect.right - aRect.right);
    const slotBottom = Math.max(0, sRect.bottom - aRect.bottom);

    // Enlarged portrait card centered right on the avatar slot (compact, not full height)
    const cardW = Math.min(280, sRect.width * 0.72);
    const cardH = Math.min(340, sRect.height - 32);
    const centerX = slotLeft + aRect.width / 2;
    const centerY = slotTop + aRect.height / 2;

    const expLeft = Math.max(
      16,
      Math.min(sRect.width - cardW - 16, centerX - cardW / 2)
    );
    const expTop = Math.max(
      16,
      Math.min(sRect.height - cardH - 16, centerY - cardH / 2)
    );
    const expRight = Math.max(16, sRect.width - (expLeft + cardW));
    const expBottom = Math.max(16, sRect.height - (expTop + cardH));

    setClipBox({
      collapsed: `inset(${slotTop}px ${slotRight}px ${slotBottom}px ${slotLeft}px round 17.6px)`,
      expanded: `inset(${expTop}px ${expRight}px ${expBottom}px ${expLeft}px round 22px)`,
      cardLeft: expLeft,
      cardTop: expTop,
      cardWidth: cardW,
      cardHeight: cardH,
    });
  };

  useLayoutEffect(() => {
    measureClipBox();
    window.addEventListener("resize", measureClipBox);
    return () => window.removeEventListener("resize", measureClipBox);
  }, []);

  const handleAvatarEnter = () => {
    measureClipBox();
    setAvatarExpanded(true);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden pt-14 pb-10 lg:pt-[110px] lg:pb-14"
    >
      {/* Base Layer: Normal Solid Hero Text & Content (never moves, never changes color outside image) */}
      <div className="container-portfolio relative z-10 flex flex-col items-center">
        {/* Heading + Portrait Avatar */}
        <div className="flex max-w-[1146px] flex-col items-center gap-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <h1 className="font-display text-[44px] sm:text-[62px] lg:text-[80px] font-medium leading-[1.05] tracking-[-2.48px] text-ink">
              <SubtleWordReveal
                text={greetingText}
                delayStart={0.04}
                stagger={0.06}
              />
            </h1>

            {/* Fixed 96×96 Avatar Slot & Hover Trigger */}
            <motion.div
              ref={avatarSlotRef}
              onMouseEnter={handleAvatarEnter}
              onMouseLeave={() => setAvatarExpanded(false)}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_EDITORIAL }}
              className="relative z-30 size-[68px] sm:size-[84px] lg:size-[96px] shrink-0 overflow-hidden rounded-[17.6px] cursor-pointer"
            >
              <Image
                src="/assets/hero/khaleel-portrait.png"
                alt={t("portraitAlt")}
                fill
                priority
                sizes="96px"
                className="object-cover"
              />
            </motion.div>
          </div>

          <p className="font-sans text-[28px] sm:text-[42px] lg:text-[62px] font-normal leading-[1.2] lg:leading-[74px] tracking-[-1.2px] lg:tracking-[-2.48px] text-ink-muted">
            {startText && (
              <span className="me-[0.22em]">
                <SubtleWordReveal
                  text={startText}
                  delayStart={statementBaseDelay}
                  stagger={wordStagger}
                />
              </span>
            )}
            <span className="relative me-[0.22em] inline-block overflow-hidden px-2.5 py-0 lg:px-3.5 lg:py-0.5 leading-[1.12] align-baseline">
              {/* Directional Crimson Highlighter Fill: L->R in EN, R->L in AR */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.72,
                  delay: highlightDelay + 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className="pointer-events-none absolute inset-0 origin-left rtl:origin-right bg-brand-crimson"
              />
              <span className="relative z-10 whitespace-nowrap text-white">
                <SubtleWordReveal
                  text={highlightText}
                  delayStart={highlightDelay}
                  stagger={wordStagger}
                  className="text-white"
                />
              </span>
            </span>
            {endText && (
              <SubtleWordReveal
                text={endText}
                delayStart={endDelay}
                stagger={wordStagger}
              />
            )}
          </p>
        </div>

        {/* 5 Individual Figma Project Cards — Bottom-Up Flower Blossom Fan */}
        <div dir="ltr" className="mt-14 lg:mt-[100px] w-full max-w-[1236px]">
          <div className="relative aspect-[1236/304] w-full">
            {HERO_CARDS.map((card) => (
              <motion.div
                key={card.id}
                style={{
                  ...card.style,
                  transformOrigin: "bottom center",
                }}
                initial={card.initial}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  rotate: card.rotate,
                  scale: 1,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.04,
                  transition: { duration: 0.35, ease: EASE_EDITORIAL },
                }}
                transition={{
                  duration: 0.95,
                  delay: card.delay,
                  ease: EASE_BLOSSOM,
                }}
                className={`absolute aspect-[4/3] ${card.zClass}`}
              >
                <Link
                  href={card.href}
                  aria-label={card.alt}
                  className="relative block size-full overflow-hidden rounded-[12px] md:rounded-[18px]"
                >
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    priority
                    sizes="(max-width: 1236px) 26vw, 320px"
                    className="object-cover"
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Exact Figma Mouse Scroll Indicator (Node 115:62) — 24px below cards */}
        <motion.a
          href="#selected-works"
          aria-label={t("scrollDown")}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.72, ease: EASE_EDITORIAL }}
          className="group mt-6 inline-flex items-center justify-center transition-opacity duration-300 hover:opacity-70"
        >
          <div className="relative h-[88px] w-[35px]">
            <img
              src="/assets/icons/scroll-mouse-body.svg"
              alt=""
              aria-hidden="true"
              className="absolute left-[28%] top-[20%] h-[32%] w-[44%] object-contain"
            />
            <motion.img
              src="/assets/icons/scroll-mouse-wheel.svg"
              alt=""
              aria-hidden="true"
              className="absolute left-1/2 top-[29%] h-[4.5px] w-[2px] -translate-x-1/2 object-contain"
              animate={{
                y: [0, 8, 0],
                opacity: [1, 0.25, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: EASE_EDITORIAL,
              }}
            />
            <motion.img
              src="/assets/icons/scroll-chevron.svg"
              alt=""
              aria-hidden="true"
              className="absolute left-[27%] top-[73%] h-[9%] w-[46%] object-contain"
              animate={{
                y: [0, 4, 0],
                opacity: [0.3, 0.85, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: EASE_EDITORIAL,
              }}
            />
            <motion.img
              src="/assets/icons/scroll-chevron.svg"
              alt=""
              aria-hidden="true"
              className="absolute left-[27%] top-[86%] h-[9%] w-[46%] object-contain"
              animate={{
                y: [0, 4, 0],
                opacity: [0.15, 0.55, 0.15],
              }}
              transition={{
                duration: 2,
                delay: 0.22,
                repeat: Infinity,
                ease: EASE_EDITORIAL,
              }}
            />
          </div>
        </motion.a>
      </div>

      {/* Clipped Enlarged Portrait Card + Pixel-Exact White-Outline Text ONLY inside the card bounds */}
      {clipBox && (
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            clipPath: avatarExpanded ? clipBox.expanded : clipBox.collapsed,
            opacity: avatarExpanded ? 1 : 0,
          }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="pointer-events-none absolute inset-0 z-20"
        >
          {/* Portrait Image fitted directly to the card frame (no section-wide over-zoom) */}
          <div
            style={{
              left: clipBox.cardLeft,
              top: clipBox.cardTop,
              width: clipBox.cardWidth,
              height: clipBox.cardHeight,
            }}
            className="absolute overflow-hidden"
          >
            <motion.div
              animate={{ scale: avatarExpanded ? 1 : 1.08 }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
              className="relative size-full"
            >
              <Image
                src="/assets/hero/khaleel-portrait.png"
                alt=""
                fill
                sizes="(max-width: 768px) 86vw, 440px"
                className="object-cover object-top"
              />
            </motion.div>
          </div>

          {/* Exact-Position White-Outlined Text Clone (clipped strictly to the portrait card) */}
          <div className="container-portfolio relative z-10 flex flex-col items-center pt-14 lg:pt-[110px]">
            <div className="flex max-w-[1146px] flex-col items-center gap-6 text-center">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <div className="font-display text-[44px] sm:text-[62px] lg:text-[80px] font-medium leading-[1.05] tracking-[-2.48px] text-transparent [-webkit-text-stroke:1.25px_#ffffff] lg:[-webkit-text-stroke:1.75px_#ffffff]">
                  <StaticWords text={greetingText} />
                </div>
                <div className="size-[68px] sm:size-[84px] lg:size-[96px] shrink-0" />
              </div>

              <div className="font-sans text-[28px] sm:text-[42px] lg:text-[62px] font-normal leading-[1.2] lg:leading-[74px] tracking-[-1.2px] lg:tracking-[-2.48px] text-transparent [-webkit-text-stroke:1.25px_#ffffff] lg:[-webkit-text-stroke:1.5px_#ffffff]">
                {startText && (
                  <span className="me-[0.22em]">
                    <StaticWords text={startText} />
                  </span>
                )}
                <span className="relative me-[0.22em] inline-block px-2.5 py-0 lg:px-3.5 lg:py-0.5 leading-[1.12] align-baseline">
                  <span className="whitespace-nowrap">
                    <StaticWords text={highlightText} />
                  </span>
                </span>
                {endText && <StaticWords text={endText} />}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
