import { For, onMount, ownEffect, Show } from "@zaakiyjs/core";
import { computed, effect, signal } from "@zaakiyjs/signals";
import { animateElement } from "@zaakiyjs/motion";
import { localeSignal, messagesSignal } from "../../i18n/locale";
import { EASE_EDITORIAL } from "../../lib/motion";

const MAX_MESSAGES = 10;

interface ChatMessage {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly text: string;
}

interface FormattedLine {
  readonly id: string;
  readonly isBullet: boolean;
  readonly isEmpty: boolean;
  readonly segments: readonly {
    readonly id: string;
    readonly bold: boolean;
    readonly text: string;
  }[];
}

function parseReplyLines(text: string): FormattedLine[] {
  const lines = text.replace(/\s+\*\s+(?=\*\*)/g, "\n* ").split("\n");
  return lines.map((line, index) => {
    const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
    const content = bullet ? bullet[1] ?? "" : line;
    const parts = content.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
    const segments = parts.map((part, partIndex) => {
      const isBold = part.startsWith("**") && part.endsWith("**");
      return {
        id: `${index}-${partIndex}`,
        bold: isBold,
        text: isBold ? part.slice(2, -2) : part,
      };
    });
    return {
      id: `line-${index}`,
      isBullet: Boolean(bullet),
      isEmpty: !line,
      segments,
    };
  });
}

function FormattedReply(props: { readonly text: () => string }) {
  const lines = computed(() => parseReplyLines(props.text()));
  return (
    <div>
      <For each={lines.value} by={(line) => line.id}>
        {(line) => (
          <div
            class={
              line.isBullet
                ? "kp-chat-bullet"
                : line.isEmpty
                  ? "kp-chat-spacer"
                  : ""
            }
          >
            <Show when={line.isBullet}>
              <span aria-hidden="true">•</span>
            </Show>
            <span>
              <For each={line.segments} by={(seg) => seg.id}>
                {(seg) => (
                  <span class={seg.bold ? "kp-chat-bold" : ""}>{seg.text}</span>
                )}
              </For>
            </span>
          </div>
        )}
      </For>
    </div>
  );
}

function SparkleIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      class="kp-sparkle"
    >
      <path d="M10 1.5C10.45 6.1 13.9 9.55 18.5 10C13.9 10.45 10.45 13.9 10 18.5C9.55 13.9 6.1 10.45 1.5 10C6.1 9.55 9.55 6.1 10 1.5Z" />
    </svg>
  );
}

export function AskKhaleelWidget() {
  const open = signal(false);
  const input = signal("");
  const messages = signal<readonly ChatMessage[]>([]);
  const isTyping = signal(false);
  const streamStarted = signal(false);
  const hasError = signal(false);

  let scrollEl: HTMLDivElement | null = null;

  const userMessageCount = computed(
    () => messages.value.filter((m) => m.role === "user").length
  );
  const limitReached = computed(() => userMessageCount.value >= MAX_MESSAGES);
  const sendDisabled = computed(
    () => !input.value.trim() || isTyping.value || limitReached.value
  );
  const showTypingDots = computed(() => isTyping.value && !streamStarted.value);
  const isEmptyChat = computed(() => messages.value.length === 0);

  const suggestedPrompts = computed(() => [
    { id: "p1", text: messagesSignal.value.Chat.prompts.p1 },
    { id: "p2", text: messagesSignal.value.Chat.prompts.p2 },
    { id: "p3", text: messagesSignal.value.Chat.prompts.p3 },
    { id: "p4", text: messagesSignal.value.Chat.prompts.p4 },
  ]);

  ownEffect(() =>
    effect(() => {
      void messages.value;
      void isTyping.value;
      void open.value;
      if (scrollEl) {
        scrollEl.scrollTop = scrollEl.scrollHeight;
      }
    })
  );

  onMount(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open.value) {
        open.value = false;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isTyping.value || limitReached.value) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
    };
    const nextHistory = [...messages.value, userMsg];
    messages.value = nextHistory;
    input.value = "";
    isTyping.value = true;
    streamStarted.value = false;
    hasError.value = false;
    const assistantId = `a-${Date.now()}`;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale: localeSignal.value,
          messages: nextHistory.map(({ role, text: msgText }) => ({
            role,
            text: msgText,
          })),
        }),
      });
      if (!response.ok) throw new Error("Chat request failed");
      if (!response.body) throw new Error("Missing response stream");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      while (true) {
        const { done, value } = await reader.read();
        const chunk = decoder.decode(value, { stream: !done });
        if (chunk) {
          reply += chunk;
          streamStarted.value = true;
          messages.value = [
            ...messages.value.filter((message) => message.id !== assistantId),
            { id: assistantId, role: "assistant", text: reply },
          ];
        }
        if (done) break;
      }
      if (!reply.trim()) throw new Error("Empty reply");
    } catch {
      hasError.value = true;
    } finally {
      isTyping.value = false;
      streamStarted.value = false;
    }
  };

  const animatePanelMount = (el: HTMLElement | null) => {
    if (!el) return;
    animateElement(el, {
      keyframes: [
        { opacity: 0, transform: "translateY(18px) scale(0.96)" },
        { opacity: 1, transform: "translateY(0px) scale(1)" },
      ],
      duration: 320,
      easing: EASE_EDITORIAL,
      reducedMotion: "respect",
    });
  };

  const animateTriggerMount = (el: HTMLButtonElement | null) => {
    if (!el) return;
    animateElement(el, {
      keyframes: [
        { opacity: 0, transform: "translateY(12px) scale(0.94)" },
        { opacity: 1, transform: "translateY(0px) scale(1)" },
      ],
      duration: 280,
      easing: EASE_EDITORIAL,
      reducedMotion: "respect",
    });
  };

  return (
    <div class="kp-chat-root">
      <Show
        when={open.value}
        fallback={
          <button
            ref={animateTriggerMount}
            type="button"
            onClick={() => {
              open.value = true;
            }}
            class="kp-chat-trigger"
          >
            <SparkleIcon />
            <span>{messagesSignal.value.Chat.trigger}</span>
          </button>
        }
      >
        <section
          ref={animatePanelMount}
          role="dialog"
          aria-label={messagesSignal.value.Chat.title}
          class="kp-chat-panel"
        >
          <header class="kp-chat-header">
            <div class="kp-chat-header-title">
              <SparkleIcon />
              <span>{messagesSignal.value.Chat.title}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                open.value = false;
              }}
              aria-label={messagesSignal.value.Chat.close}
              class="kp-chat-close"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                width={16}
                height={16}
                aria-hidden="true"
              >
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </button>
          </header>

          <div
            ref={(el) => {
              scrollEl = el;
            }}
            class="kp-chat-body"
          >
            <Show
              when={isEmptyChat.value}
              fallback={
                <div class="kp-chat-messages">
                  <For each={messages.value} by={(msg) => msg.id}>
                    {(msg) => (
                      <div
                        class={
                          msg.role === "user"
                            ? "kp-chat-row kp-chat-row--user"
                            : "kp-chat-row kp-chat-row--assistant"
                        }
                      >
                        <div
                          class={
                            msg.role === "user"
                              ? "kp-chat-bubble kp-chat-bubble--user"
                              : "kp-chat-bubble kp-chat-bubble--assistant"
                          }
                        >
                          <Show
                            when={msg.role === "assistant"}
                            fallback={<span>{msg.text}</span>}
                          >
                            <FormattedReply text={() => msg.text} />
                          </Show>
                        </div>
                      </div>
                    )}
                  </For>

                  <Show when={showTypingDots.value}>
                    <div class="kp-chat-row kp-chat-row--assistant">
                      <div class="kp-chat-typing">
                        <span class="kp-chat-dot" />
                        <span class="kp-chat-dot kp-chat-dot--2" />
                        <span class="kp-chat-dot kp-chat-dot--3" />
                      </div>
                    </div>
                  </Show>

                  <Show when={hasError.value}>
                    <p role="alert" class="kp-chat-error">
                      {messagesSignal.value.Chat.error}
                    </p>
                  </Show>
                </div>
              }
            >
              <div class="kp-chat-empty">
                <h2 class="kp-chat-greeting">
                  {messagesSignal.value.Chat.greeting}
                </h2>
                <div class="kp-chat-prompts">
                  <For each={suggestedPrompts.value} by={(item) => item.id}>
                    {(item) => (
                      <button
                        type="button"
                        onClick={() => {
                          void sendMessage(item.text);
                        }}
                        class="kp-chat-chip"
                      >
                        {item.text}
                      </button>
                    )}
                  </For>
                </div>
              </div>
            </Show>
          </div>

          <div class="kp-chat-footer">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input.value);
              }}
              class="kp-chat-form"
            >
              <input
                type="text"
                value={input.value}
                onInput={(e) => {
                  const target = e.target as HTMLInputElement | null;
                  if (target) input.value = target.value;
                }}
                disabled={limitReached.value}
                placeholder={messagesSignal.value.Chat.placeholder}
                class="kp-chat-input"
              />
              <button
                type="submit"
                disabled={sendDisabled.value}
                aria-label={messagesSignal.value.Chat.send}
                class="kp-chat-send"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  width={16}
                  height={16}
                  aria-hidden="true"
                >
                  <path d="M10 15V5M5.5 9.5L10 5l4.5 4.5" />
                </svg>
              </button>
            </form>

            <div class="kp-chat-meta">
              <span>{messagesSignal.value.Chat.disclaimer}</span>
              <span class="kp-chat-count kp-font-mono">
                {userMessageCount.value}/{MAX_MESSAGES}
              </span>
            </div>

            <div class="kp-chat-powered">
              <span>{messagesSignal.value.Chat.poweredBy}</span>
              <span dir="ltr" class="kp-zaakiy-mark kp-font-anta">
                ZaakiyV3RSE
              </span>
            </div>
          </div>
        </section>
      </Show>
    </div>
  );
}
