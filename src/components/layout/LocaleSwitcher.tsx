"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("Nav");

  const nextLocale = locale === "en" ? "ar" : "en";

  const handleSwitch = () => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={`Switch language to ${nextLocale === "ar" ? "Arabic" : "English"}`}
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-hairline px-3.5 py-2 font-display text-sm font-semibold tracking-[-0.32px] text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white cursor-pointer",
        className
      )}
    >
      {t("switchLanguage")}
    </button>
  );
}
