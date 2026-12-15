import { createOwner, disposeOwner } from "@zaakiyjs/core";
import {
  createBrowserHistory,
  createRouter,
  defineRoute,
} from "@zaakiyjs/router";
import { signal } from "@zaakiyjs/signals";
import {
  applyDocumentLocale,
  localeSignal,
  messagesSignal,
  parseLocaleFromPathname,
  type AppLocale,
} from "../i18n/locale";
import { getCaseStudyBySlug } from "../data/case-studies";

export type RouteView = "home" | "about" | "works" | "case-study";

export interface ResolvedRoute {
  readonly view: RouteView;
  readonly locale: AppLocale;
  readonly strippedPath: string;
  readonly slug: string;
}

const appRoutes = [
  defineRoute({ id: "home", path: "/" }),
  defineRoute({ id: "about", path: "/about" }),
  defineRoute({ id: "works", path: "/works" }),
  defineRoute({ id: "case-study", path: "/works/:slug" }),
] as const;

export function resolveLocation(pathname: string): ResolvedRoute {
  const { locale, strippedPath } = parseLocaleFromPathname(pathname);
  const normalized =
    strippedPath.length > 1 && strippedPath.endsWith("/")
      ? strippedPath.slice(0, -1)
      : strippedPath;

  if (normalized === "/about") {
    return { view: "about", locale, strippedPath: "/about", slug: "" };
  }
  if (normalized === "/works") {
    return { view: "works", locale, strippedPath: "/works", slug: "" };
  }
  if (normalized.startsWith("/works/")) {
    const slug = decodeURIComponent(normalized.slice("/works/".length));
    if (getCaseStudyBySlug(slug)) {
      return {
        view: "case-study",
        locale,
        strippedPath: `/works/${slug}`,
        slug,
      };
    }
    return { view: "works", locale, strippedPath: "/works", slug: "" };
  }
  return { view: "home", locale, strippedPath: "/", slug: "" };
}

function initialResolved(): ResolvedRoute {
  if (typeof window === "undefined") {
    return { view: "home", locale: "en", strippedPath: "/", slug: "" };
  }
  return resolveLocation(window.location.pathname);
}

const initial = initialResolved();
export const routeViewSignal = signal<RouteView>(initial.view);
export const routePathSignal = signal<string>(initial.strippedPath);
export const routeSlugSignal = signal<string>(initial.slug);

let routerInstance: ReturnType<typeof createRouter> | null = null;
let routerOwner: ReturnType<typeof createOwner> | null = null;

export function buildLocalizedHref(
  path: string,
  locale: AppLocale = localeSignal.value
): string {
  const [rawPath, hashPart] = path.split("#");
  const normalizedPath = !rawPath || rawPath === "/" ? "/" : rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  const prefix = locale === "ar" ? "/ar" : "";
  const fullPath =
    normalizedPath === "/"
      ? prefix || "/"
      : `${prefix}${normalizedPath}`;
  return hashPart ? `${fullPath}#${hashPart}` : fullPath;
}

export function syncDocumentMeta(): void {
  if (typeof document === "undefined") return;
  const view = routeViewSignal.value;
  const locale = localeSignal.value;
  const meta = messagesSignal.value.Metadata;

  applyDocumentLocale(locale);

  let title = meta.title;
  let description = meta.description;

  if (view === "about") {
    title = meta.aboutTitle;
  } else if (view === "works") {
    title = meta.worksTitle;
  } else if (view === "case-study") {
    const study = getCaseStudyBySlug(routeSlugSignal.value);
    if (study) {
      title = `${study.heroSubtitle[locale]} — Khaleel Rahman`;
      description = study.overview[locale];
    }
  }

  document.title = title;
  const descTag = document.querySelector('meta[name="description"]');
  if (descTag) {
    descTag.setAttribute("content", description);
  }
}

export function syncFromWindowLocation(): void {
  if (typeof window === "undefined") return;
  const resolved = resolveLocation(window.location.pathname);
  localeSignal.value = resolved.locale;
  routeViewSignal.value = resolved.view;
  routePathSignal.value = resolved.strippedPath;
  routeSlugSignal.value = resolved.slug;
  syncDocumentMeta();
}

export function initAppRouter(): () => void {
  if (typeof window === "undefined") return () => {};

  if (!routerInstance) {
    routerOwner = createOwner();
    routerInstance = createRouter({
      owner: routerOwner,
      routes: appRoutes,
      history: createBrowserHistory(),
    });
  }

  syncFromWindowLocation();

  const onPopState = () => {
    syncFromWindowLocation();
  };

  window.addEventListener("popstate", onPopState);
  return () => {
    window.removeEventListener("popstate", onPopState);
    if (routerOwner) {
      disposeOwner(routerOwner);
      routerOwner = null;
      routerInstance = null;
    }
  };
}

export function navigateTo(
  path: string,
  options?: { locale?: AppLocale; replace?: boolean }
): void {
  if (typeof window === "undefined") return;
  const targetLocale = options?.locale ?? localeSignal.value;
  const [, hashPart] = path.split("#");
  const fullUrl = buildLocalizedHref(path, targetLocale);

  if (options?.replace) {
    window.history.replaceState(null, "", fullUrl);
  } else {
    window.history.pushState(null, "", fullUrl);
  }

  syncFromWindowLocation();

  if (hashPart) {
    window.setTimeout(() => {
      document.getElementById(hashPart)?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

export function handleNavClick(
  event: MouseEvent,
  path: string,
  afterNavigate?: () => void
): void {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  event.preventDefault();
  afterNavigate?.();
  navigateTo(path);
}

export function switchLocale(nextLocale: AppLocale): void {
  navigateTo(routePathSignal.value, { locale: nextLocale, replace: true });
}
