import { computed, signal } from "@zaakiyjs/signals";
import enMessages from "../messages/en.json";
import arMessages from "../messages/ar.json";

export type AppLocale = "en" | "ar";
export const LOCALES: readonly AppLocale[] = ["en", "ar"];
export const DEFAULT_LOCALE: AppLocale = "en";

export type Messages = typeof enMessages;

export function parseLocaleFromPathname(pathname: string): {
  locale: AppLocale;
  strippedPath: string;
} {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (clean === "/ar" || clean.startsWith("/ar/")) {
    const rest = clean.slice(3) || "/";
    return { locale: "ar", strippedPath: rest };
  }
  if (clean === "/en" || clean.startsWith("/en/")) {
    const rest = clean.slice(3) || "/";
    return { locale: "en", strippedPath: rest };
  }
  return { locale: DEFAULT_LOCALE, strippedPath: clean };
}

function detectInitialLocale(): AppLocale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  return parseLocaleFromPathname(window.location.pathname).locale;
}

export const localeSignal = signal<AppLocale>(detectInitialLocale());
export const isRtlSignal = computed(() => localeSignal.value === "ar");
export const messagesSignal = computed<Messages>(() =>
  localeSignal.value === "ar" ? arMessages : enMessages
);

export function applyDocumentLocale(locale: AppLocale): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
}
