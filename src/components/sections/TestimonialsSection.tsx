"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { TESTIMONIAL_KEYS } from "@/data/portfolio";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { FadeIn } from "@/components/motion/FadeIn";
import { EASE_EDITORIAL } from "@/lib/motion";

export function TestimonialsSection() {
  const t = useTranslations("Home.Testimonials");
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIAL_KEYS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const progressPercent = ((activeIndex + 1) / total) * 100;

  return (
    <section className="w-full py-20 lg:py-[150px] overflow-hidden">
      <div className="container-portfolio flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20 xl:gap-[160px]">
        {/* Left Column: Quote Icon + Heading + Controls */}
        <FadeIn className="flex w-full shrink-0 flex-col items-start gap-10 lg:w-[325px] lg:gap-[54px]">
          <img
            src="/assets/icons/quote-lg.svg"
            alt=""
            width={77}
            height={55}
            aria-hidden="true"
            className="h-[55px] w-[77px] object-contain"
          />

          <div className="flex w-full flex-col gap-8">
            <h2 className="font-display text-[42px] lg:text-[62px] font-normal leading-[1.04] tracking-[-0.64px] text-black">
              <span className="block">{t("titleLine1")}</span>
              <span className="block">{t("titleLine2")}</span>
            </h2>

            {/* Prev / Progress Bar / Next */}
            <div className="flex w-full items-center gap-6">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t("prevLabel")}
                className="inline-flex size-8 items-center justify-center transition-opacity hover:opacity-60 cursor-pointer"
              >
                <ArrowIcon variant="muted" direction="backward" />
              </button>

              <div className="relative h-[3px] flex-1 overflow-hidden bg-hairline">
                <motion.div
                  className="absolute inset-y-0 start-0 bg-black"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label={t("nextLabel")}
                className="inline-flex size-8 items-center justify-center transition-opacity hover:opacity-60 cursor-pointer"
              >
                <ArrowIcon variant="dark" direction="forward" />
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Right Column: Horizontal Dark Gradient Cards */}
        <div className="flex-1 overflow-x-auto pb-4 lg:overflow-hidden">
          <motion.div
            animate={{ x: `-${activeIndex * 40}px` }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="flex gap-6 lg:gap-10"
          >
            {TESTIMONIAL_KEYS.map((key, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <article
                  key={key}
                  onClick={() => setActiveIndex(idx)}
                  className={`bg-testimonial-card flex w-[320px] sm:w-[420px] lg:w-[446px] shrink-0 flex-col gap-10 border border-card-dark-border p-8 lg:p-10 transition-opacity duration-300 cursor-pointer ${
                    isCurrent ? "opacity-100" : "opacity-65 hover:opacity-90"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-4">
                      <div className="relative size-20 overflow-hidden rounded-full">
                        <Image
                          src="/assets/testimonials/praveen-kumar.png"
                          alt={t(`items.${key}.name`)}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-col gap-1 tracking-[-0.64px]">
                        <h3 className="font-display text-[22px] lg:text-[24px] font-medium leading-[26px] text-white">
                          {t(`items.${key}.name`)}
                        </h3>
                        <p className="font-sans text-[16px] font-normal leading-[22px] text-on-dark-muted">
                          {t(`items.${key}.role`)}
                        </p>
                      </div>
                    </div>

                    <img
                      src="/assets/icons/quote-sm.svg"
                      alt=""
                      width={39}
                      height={28}
                      aria-hidden="true"
                      className="h-7 w-[39px] shrink-0 object-contain"
                    />
                  </div>

                  <p className="font-sans text-[16px] lg:text-[18px] font-normal leading-[28px] tracking-[-0.64px] text-white">
                    {t(`items.${key}.quote`)}
                  </p>
                </article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
