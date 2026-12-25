import { Show } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import { messagesSignal } from "../i18n/locale";
import { CONTACT_INFO } from "../data/contact";
import { ArrowIcon } from "../components/ui/ArrowIcon";

export function ContactPage() {
  const nameValue = signal("");
  const emailValue = signal("");
  const messageValue = signal("");
  const statusSignal = signal<"idle" | "error" | "sent">("idle");

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    const name = nameValue.value.trim();
    const email = emailValue.value.trim();
    const message = messageValue.value.trim();

    if (!name || !email || !email.includes("@") || !message) {
      statusSignal.value = "error";
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    statusSignal.value = "sent";
    window.location.href = `${CONTACT_INFO.mailto}?subject=${subject}&body=${body}`;
    nameValue.value = "";
    emailValue.value = "";
    messageValue.value = "";
  };

  return (
    <div class="kp-contact-page">
      <div class="kp-divider" />

      <div class="kp-container kp-contact-inner">
        <div data-reveal="true" class="kp-contact-head">
          <h1 class="kp-section-title">
            {messagesSignal.value.Contact.title}
          </h1>
        </div>

        <div class="kp-contact-grid">
          <div data-reveal="true" class="kp-contact-details">
            <p class="kp-contact-lead">{messagesSignal.value.Contact.lead}</p>

            <dl class="kp-contact-dl">
              <div class="kp-contact-dl-group">
                <dt class="kp-contact-dt">
                  {messagesSignal.value.Contact.emailLabel}
                </dt>
                <dd class="kp-contact-dd">
                  <a
                    href="mailto:kaleelummathur@gmail.com"
                    dir="ltr"
                    class="kp-contact-inline-link"
                  >
                    <span>{CONTACT_INFO.email}</span>
                    <ArrowIcon variant="dark" size="sm" />
                  </a>
                </dd>
              </div>

              <div class="kp-contact-dl-group">
                <dt class="kp-contact-dt">
                  {messagesSignal.value.Contact.basedInLabel}
                </dt>
                <dd class="kp-contact-dd">
                  <span class="kp-contact-location">
                    {messagesSignal.value.Contact.basedInValue}
                  </span>
                </dd>
              </div>
            </dl>

            <div class="kp-contact-socials">
              <a
                href="https://www.linkedin.com/in/khaleel-rahman-349417237/"
                target="_blank"
                rel="noopener noreferrer"
                class="kp-contact-inline-link kp-contact-social-link"
              >
                <span>{messagesSignal.value.Footer.linkedin}</span>
                <ArrowIcon variant="dark" size="sm" />
              </a>
              <a
                href="https://www.behance.net/kaleelrahman2"
                target="_blank"
                rel="noopener noreferrer"
                class="kp-contact-inline-link kp-contact-social-link"
              >
                <span>{messagesSignal.value.Footer.behance}</span>
                <ArrowIcon variant="dark" size="sm" />
              </a>
            </div>
          </div>

          <form
            data-reveal="true"
            data-reveal-delay={100}
            onSubmit={handleSubmit}
            noValidate
            class="kp-contact-form"
          >
            <div class="kp-contact-field">
              <label htmlFor="kp-contact-name" class="kp-contact-label">
                {messagesSignal.value.Contact.nameLabel}
              </label>
              <input
                id="kp-contact-name"
                name="name"
                type="text"
                required
                value={nameValue.value}
                onInput={(e) => {
                  nameValue.value = (e.currentTarget as HTMLInputElement).value;
                  if (statusSignal.value !== "idle") statusSignal.value = "idle";
                }}
                placeholder={messagesSignal.value.Contact.namePlaceholder}
                class="kp-contact-input"
              />
            </div>

            <div class="kp-contact-field">
              <label htmlFor="kp-contact-email" class="kp-contact-label">
                {messagesSignal.value.Contact.emailFieldLabel}
              </label>
              <input
                id="kp-contact-email"
                name="email"
                type="email"
                required
                value={emailValue.value}
                onInput={(e) => {
                  emailValue.value = (e.currentTarget as HTMLInputElement).value;
                  if (statusSignal.value !== "idle") statusSignal.value = "idle";
                }}
                placeholder={messagesSignal.value.Contact.emailPlaceholder}
                class="kp-contact-input"
              />
            </div>

            <div class="kp-contact-field">
              <label htmlFor="kp-contact-message" class="kp-contact-label">
                {messagesSignal.value.Contact.messageLabel}
              </label>
              <textarea
                id="kp-contact-message"
                name="message"
                rows={4}
                required
                value={messageValue.value}
                onInput={(e) => {
                  messageValue.value = (
                    e.currentTarget as HTMLTextAreaElement
                  ).value;
                  if (statusSignal.value !== "idle") statusSignal.value = "idle";
                }}
                placeholder={messagesSignal.value.Contact.messagePlaceholder}
                class="kp-contact-textarea"
              />
            </div>

            <Show when={statusSignal.value === "error"}>
              <p role="alert" class="kp-contact-feedback kp-contact-feedback--error">
                {messagesSignal.value.Contact.validationError}
              </p>
            </Show>

            <Show when={statusSignal.value === "sent"}>
              <p role="status" class="kp-contact-feedback kp-contact-feedback--sent">
                {messagesSignal.value.Contact.success}
              </p>
            </Show>

            <div class="kp-contact-submit-row">
              <button type="submit" class="kp-contact-submit">
                <span>{messagesSignal.value.Contact.submit}</span>
                <ArrowIcon variant="light" size="sm" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div class="kp-divider" />
    </div>
  );
}
