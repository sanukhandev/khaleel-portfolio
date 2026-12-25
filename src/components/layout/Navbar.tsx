import { onMount, Show } from "@zaakiyjs/core";
import { computed, signal } from "@zaakiyjs/signals";
import { animateElement } from "@zaakiyjs/motion";
import { messagesSignal } from "../../i18n/locale";
import { handleNavClick, routePathSignal } from "../../router/app-router";
import { EASE_EDITORIAL } from "../../lib/motion";
import { ArrowIcon } from "../ui/ArrowIcon";
import { LocaleSwitcher } from "./LocaleSwitcher";

export function Navbar() {
  const mobileOpen = signal(false);
  let headerEl: HTMLElement | null = null;
  let drawerEl: HTMLDivElement | null = null;

  const isWorksActive = computed(() => routePathSignal.value.startsWith("/works"));
  const isAboutActive = computed(() => routePathSignal.value.startsWith("/about"));
  const isContactActive = computed(() => routePathSignal.value.startsWith("/contact"));

  const menuAriaLabel = computed(() =>
    mobileOpen.value
      ? messagesSignal.value.Nav.closeMenu
      : messagesSignal.value.Nav.openMenu
  );

  onMount(() => {
    if (headerEl) {
      animateElement(headerEl, {
        keyframes: [
          { opacity: 0, transform: "translateY(-8px)" },
          { opacity: 1, transform: "translateY(0px)" },
        ],
        duration: 450,
        easing: EASE_EDITORIAL,
        reducedMotion: "respect",
      });
    }
  });

  const toggleMobile = () => {
    const next = !mobileOpen.value;
    mobileOpen.value = next;
    if (next && drawerEl) {
      animateElement(drawerEl, {
        keyframes: [
          { opacity: 0, transform: "translateY(-6px)" },
          { opacity: 1, transform: "translateY(0px)" },
        ],
        duration: 280,
        easing: EASE_EDITORIAL,
        reducedMotion: "respect",
      });
    }
  };

  const closeMobile = () => {
    mobileOpen.value = false;
  };

  return (
    <header
      ref={(el) => {
        headerEl = el;
      }}
      class="kp-header"
    >
      <div class="kp-container kp-nav-row">
        <div class="kp-nav-left">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            class="kp-brand"
          >
            {messagesSignal.value.Nav.brand}
          </a>

          <div class="kp-location">
            <span class="kp-live-dot-wrap">
              <span class="kp-live-dot-ping" />
              <span class="kp-live-dot" />
            </span>
            <span class="kp-location-text">
              {messagesSignal.value.Nav.location}
            </span>
          </div>
        </div>

        <nav aria-label="Primary Navigation" class="kp-nav-desktop">
          <div class="kp-nav-links">
            <a
              href="/works"
              onClick={(e) => handleNavClick(e, "/works")}
              class={isWorksActive.value ? "kp-nav-link kp-nav-link--active" : "kp-nav-link"}
            >
              {messagesSignal.value.Nav.works}
            </a>
            <a
              href="/about"
              onClick={(e) => handleNavClick(e, "/about")}
              class={isAboutActive.value ? "kp-nav-link kp-nav-link--active" : "kp-nav-link"}
            >
              {messagesSignal.value.Nav.about}
            </a>
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              class={isContactActive.value ? "kp-nav-link kp-nav-link--active" : "kp-nav-link"}
            >
              {messagesSignal.value.Nav.contact}
            </a>
          </div>

          <div class="kp-nav-actions">
            <LocaleSwitcher />

            <a
              href="/resume.pdf"
              download="Khaleelul_Rahman_Resume.pdf"
              class="kp-resume-pill"
            >
              <span>{messagesSignal.value.Nav.resume}</span>
              <ArrowIcon variant="dark" />
            </a>
          </div>
        </nav>

        <div class="kp-mobile-controls">
          <LocaleSwitcher />
          <button
            type="button"
            onClick={toggleMobile}
            aria-label={menuAriaLabel.value}
            aria-expanded={mobileOpen.value}
            class="kp-menu-btn"
          >
            <span class="kp-hamburger">
              <span
                class={
                  mobileOpen.value
                    ? "kp-hamburger-bar kp-hamburger-bar--top-open"
                    : "kp-hamburger-bar"
                }
              />
              <span
                class={
                  mobileOpen.value
                    ? "kp-hamburger-bar kp-hamburger-bar--bot-open"
                    : "kp-hamburger-bar"
                }
              />
            </span>
          </button>
        </div>
      </div>

      <Show when={mobileOpen.value}>
        <div
          ref={(el) => {
            drawerEl = el;
          }}
          class="kp-mobile-drawer"
        >
          <div class="kp-container kp-mobile-drawer-inner">
            <a href="/works" onClick={(e) => handleNavClick(e, "/works", closeMobile)}>
              {messagesSignal.value.Nav.works}
            </a>
            <a href="/about" onClick={(e) => handleNavClick(e, "/about", closeMobile)}>
              {messagesSignal.value.Nav.about}
            </a>
            <a href="/contact" onClick={(e) => handleNavClick(e, "/contact", closeMobile)}>
              {messagesSignal.value.Nav.contact}
            </a>
            <a
              href="/resume.pdf"
              download="Khaleelul_Rahman_Resume.pdf"
              class="kp-mobile-resume"
            >
              <span>{messagesSignal.value.Nav.resume}</span>
              <ArrowIcon variant="dark" />
            </a>
          </div>
        </div>
      </Show>
    </header>
  );
}
