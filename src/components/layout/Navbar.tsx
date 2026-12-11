"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Navbar() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/works", label: t("works") },
    { href: "/about", label: t("about") },
    { href: "/#contact", label: t("contact") },
  ] as const;

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
      className="sticky top-0 z-50 w-full bg-canvas/90 backdrop-blur-md"
    >
      <div className="container-portfolio flex items-center justify-between pt-6 pb-4 lg:pt-8">
        {/* Left: Brand Wordmark + Dubai Status Badge */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-brand text-[26px] lg:text-[28px] font-bold leading-[39px] tracking-[-1.12px] text-ink transition-opacity hover:opacity-80"
          >
            {t("brand")}
          </Link>

          <div className="hidden sm:flex items-center gap-2.5">
            <span className="relative flex size-[13px] items-center justify-center">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-live opacity-25" />
              <span className="relative inline-flex size-[7px] rounded-full bg-status-live" />
            </span>
            <span className="font-display text-[15.7px] font-medium leading-[22px] tracking-[-0.64px] text-ink-subtle">
              {t("location")}
            </span>
          </div>
        </div>

        {/* Right: Desktop Navigation + Locale Switcher + Resume Pill */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-10 xl:gap-16"
        >
          <div className="flex items-center gap-8 font-display text-[16px] font-medium leading-[22px] tracking-[-0.64px] text-ink">
            {navLinks.map((item) => {
              const isActive =
                item.href !== "/#contact" && pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 transition-opacity duration-200 hover:opacity-60",
                    isActive &&
                      "after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <LocaleSwitcher />

            <a
              href="/resume.pdf"
              download="Khaleelul_Rahman_Resume.pdf"
              className="group inline-flex w-[142px] items-center justify-center gap-1.5 rounded-full border border-hairline px-2 py-3 font-display text-[16px] font-bold leading-[22px] tracking-[-0.64px] text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-white"
            >
              <span>{t("resume")}</span>
              <ArrowIcon
                variant="dark"
                className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:invert"
              />
            </a>
          </div>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-3 md:hidden">
          <LocaleSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={mobileOpen}
            className="inline-flex size-10 items-center justify-center rounded-full border border-hairline text-ink"
          >
            <span className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "block h-[1.5px] w-4 bg-ink transition-transform duration-200",
                  mobileOpen && "translate-y-[3.75px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-[1.5px] w-4 bg-ink transition-transform duration-200",
                  mobileOpen && "-translate-y-[3.75px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="overflow-hidden border-b border-hairline bg-canvas md:hidden"
          >
            <div className="container-portfolio flex flex-col gap-5 py-6 font-display text-lg font-medium text-ink">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="/resume.pdf"
                download="Khaleelul_Rahman_Resume.pdf"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline px-5 py-2.5 font-bold"
              >
                <span>{t("resume")}</span>
                <ArrowIcon variant="dark" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
