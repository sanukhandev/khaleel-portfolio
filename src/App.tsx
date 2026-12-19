import { onCleanup, onMount, type Component } from "@zaakiyjs/core";
import { mount } from "@zaakiyjs/dom";
import { effect, signal, untrack } from "@zaakiyjs/signals";
import {
  initAppRouter,
  routeSlugSignal,
  routeViewSignal,
  type RouteView,
} from "./router/app-router";
import { messagesSignal } from "./i18n/locale";
import { attachViewportReveals } from "./lib/motion";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { AskKhaleelWidget } from "./components/chat/AskKhaleelWidget";
import { HomePage } from "./pages/HomePage";

const loadPage = {
  about: () => import("./pages/AboutPage").then((module) => module.AboutPage),
  works: () => import("./pages/WorksPage").then((module) => module.WorksPage),
  "case-study": () => import("./pages/CaseStudyPage").then((module) => module.CaseStudyPage),
} satisfies Record<Exclude<RouteView, "home">, () => Promise<Component>>;

export function App() {
  const outlet = signal<HTMLElement | null>(null);

  onMount(() => {
    const stopRouter = initAppRouter();
    let currentView: RouteView | undefined;
    let mounted: ReturnType<typeof mount> | undefined;
    let stopReveals: (() => void) | undefined;
    let frame = 0;
    let request = 0;

    const refreshReveals = () => {
      window.cancelAnimationFrame(frame);
      stopReveals?.();
      frame = window.requestAnimationFrame(() => {
        stopReveals = attachViewportReveals(document);
      });
    };

    const replacePage = (Page: Component, view: RouteView, target: HTMLElement) => {
      mounted?.dispose();
      target.replaceChildren();
      mounted = mount(() => <Page />, target);
      currentView = view;
      refreshReveals();
    };

    const renderRoute = effect(() => {
      const view = routeViewSignal.value;
      void routeSlugSignal.value;
      const version = ++request;
      const target = outlet.value;
      if (!target) return;
      if (currentView === view) {
        refreshReveals();
      } else if (view === "home") {
        untrack(() => replacePage(HomePage, view, target));
      } else {
        void loadPage[view]().then((Page) => {
          if (version === request) replacePage(Page, view, target);
        }).catch(() => {
          if (version !== request) return;
          mounted?.dispose();
          mounted = undefined;
          currentView = undefined;
          const error = document.createElement("p");
          error.className = "kp-container";
          error.setAttribute("role", "alert");
          error.textContent = messagesSignal.value.RouteError.message + " ";
          const retry = document.createElement("a");
          retry.href = location.href;
          retry.textContent = messagesSignal.value.RouteError.retry;
          error.append(retry);
          target.replaceChildren(error);
        });
      }
    });

    onCleanup(() => {
      request++;
      renderRoute.dispose();
      window.cancelAnimationFrame(frame);
      stopReveals?.();
      mounted?.dispose();
      stopRouter();
    });
  });

  return (
    <div>
      <div class="kp-shell">
        <Navbar />
        <main class="kp-main" ref={(element) => { outlet.value = element; }} />
        <Footer />
      </div>
      <AskKhaleelWidget />
    </div>
  );
}
