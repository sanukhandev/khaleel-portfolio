import { messagesSignal } from "../../i18n/locale";
import { handleNavClick } from "../../router/app-router";
import { ArrowIcon } from "../ui/ArrowIcon";
import { CONTACT_INFO } from "../../data/contact";

export function Footer() {
  return (
    <footer id="contact" class="kp-footer">
      <div class="kp-container kp-footer-inner">
        <div data-reveal="true" class="kp-footer-top">
          <h2 class="kp-footer-title">{messagesSignal.value.Footer.title}</h2>

          <div class="kp-footer-cta-col">
            <p class="kp-footer-lead">{messagesSignal.value.Footer.lead}</p>

            <div class="kp-footer-actions">
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, "/contact")}
                class="kp-footer-pill"
              >
                <span>{messagesSignal.value.Footer.cta}</span>
                <ArrowIcon variant="light" />
              </a>

              <div dir="ltr" class="kp-footer-contacts">
                <a href="mailto:kaleelummathur@gmail.com">{CONTACT_INFO.email}</a>
                <a href="tel:+971523731502">{CONTACT_INFO.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>

        <div class="kp-footer-bottom">
          <div class="kp-footer-legal">
            <p class="kp-footer-copy">{messagesSignal.value.Footer.copyright}</p>
            <a
              href="https://zaakiy-js-home.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              class="kp-footer-madewith"
            >
              <span>{messagesSignal.value.Footer.madeWith}</span>
              <span dir="ltr" class="kp-footer-zaakiy kp-font-anta">
                ZaakiyJS
              </span>
            </a>
          </div>

          <div class="kp-footer-socials">
            <a
              href="https://www.linkedin.com/in/khaleel-rahman-349417237/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {messagesSignal.value.Footer.linkedin}
            </a>
            <a
              href="https://www.behance.net/kaleelrahman2"
              target="_blank"
              rel="noopener noreferrer"
            >
              {messagesSignal.value.Footer.behance}
            </a>
            <a
              href="https://wa.me/971523731502"
              target="_blank"
              rel="noopener noreferrer"
            >
              {messagesSignal.value.Footer.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
