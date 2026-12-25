import { onMount, ownEffect, Show } from "@zaakiyjs/core";
import { effect } from "@zaakiyjs/signals";
import {
  initAppRouter,
  routeSlugSignal,
  routeViewSignal,
} from "./router/app-router";
import { attachViewportReveals } from "./lib/motion";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { AskKhaleelWidget } from "./components/chat/AskKhaleelWidget";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { WorksPage } from "./pages/WorksPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { ContactPage } from "./pages/ContactPage";

export function App() {
  onMount(() => initAppRouter());

  ownEffect(() =>
    effect(() => {
      void routeViewSignal.value;
      void routeSlugSignal.value;
      let dispose: (() => void) | undefined;
      const frame = window.requestAnimationFrame(() => {
        dispose = attachViewportReveals(document);
      });
      return () => {
        window.cancelAnimationFrame(frame);
        dispose?.();
      };
    })
  );

  return (
    <div>
      <div class="kp-shell">
        <Navbar />
        <main class="kp-main">
          <Show when={routeViewSignal.value === "home"}>
            <HomePage />
          </Show>
          <Show when={routeViewSignal.value === "about"}>
            <AboutPage />
          </Show>
          <Show when={routeViewSignal.value === "works"}>
            <WorksPage />
          </Show>
          <Show when={routeViewSignal.value === "case-study"}>
            <CaseStudyPage />
          </Show>
          <Show when={routeViewSignal.value === "contact"}>
            <ContactPage />
          </Show>
        </main>
        <Footer />
      </div>
      <AskKhaleelWidget />
    </div>
  );
}
