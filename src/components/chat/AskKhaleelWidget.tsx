"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { EASE_EDITORIAL } from "@/lib/motion";

const MAX_MESSAGES = 10;

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

function formatReply(text: string): ReactNode {
  const lines = text.replace(/\s+\*\s+(?=\*\*)/g, "\n* ").split("\n");
  return lines.map((line, index) => {
    const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
    const content = bullet ? bullet[1] : line;
    const parts = content.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
    const formatted = parts.map((part, partIndex) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={partIndex} className="font-semibold">{part.slice(2, -2)}</strong>
      ) : part
    );
    return bullet ? (
      <div key={index} className="flex gap-2">
        <span aria-hidden="true">•</span>
        <span>{formatted}</span>
      </div>
    ) : (
      <p key={index} className={line ? "" : "h-2"}>{formatted}</p>
    );
  });
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 1.5C10.45 6.1 13.9 9.55 18.5 10C13.9 10.45 10.45 13.9 10 18.5C9.55 13.9 6.1 10.45 1.5 10C6.1 9.55 9.55 6.1 10 1.5Z" />
    </svg>
  );
}

export function AskKhaleelWidget() {
  const t = useTranslations("Chat");
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [streamStarted, setStreamStarted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const locale = useLocale();
  const scrollRef = useRef<HTMLDivElement>(null);

  const userMessageCount = messages.filter((m) => m.role === "user").length;
  const limitReached = userMessageCount >= MAX_MESSAGES;

  const suggestedPrompts = [
    t("prompts.p1"),
    t("prompts.p2"),
    t("prompts.p3"),
    t("prompts.p4"),
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isTyping || limitReached) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setStreamStarted(false);
    setHasError(false);
    const assistantId = `a-${Date.now()}`;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages: [...messages, userMsg].map(({ role, text }) => ({ role, text })) }),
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
          setStreamStarted(true);
          setMessages((prev) => [
            ...prev.filter((message) => message.id !== assistantId),
            { id: assistantId, role: "assistant", text: reply },
          ]);
        }
        if (done) break;
      }
      if (!reply.trim()) throw new Error("Empty reply");
    } catch {
      setHasError(true);
    } finally {
      setIsTyping(false);
      setStreamStarted(false);
    }
  };

  return (
    <div className="fixed bottom-5 end-5 z-50 flex flex-col items-end">
      <AnimatePresence mode="wait">
        {open ? (
          <motion.section
            key="chat-panel"
            role="dialog"
            aria-label={t("title")}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            className="flex h-[min(650px,calc(100vh-2.5rem))] w-[calc(100vw-2.5rem)] max-w-[392px] flex-col overflow-hidden rounded-[22px] border border-hairline bg-gradient-to-b from-surface-blush via-white to-white shadow-[0_20px_60px_rgba(0,0,0,0.14)]"
          >
            {/* Header */}
            <header className="flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-2.5">
                <SparkleIcon className="size-4 text-brand-crimson" />
                <span className="font-display text-[15px] font-medium tracking-[-0.32px] text-ink">
                  {t("title")}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("close")}
                className="inline-flex size-8 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-black/5 hover:text-ink cursor-pointer"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  className="size-4"
                  aria-hidden="true"
                >
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              </button>
            </header>

            {/* Body */}
            <div
              ref={scrollRef}
              className="flex flex-1 flex-col overflow-y-auto px-5 pb-4"
            >
              {messages.length === 0 ? (
                <div className="mt-auto flex flex-col items-start gap-3 pt-10">
                  <h2 className="mb-1 font-display text-[22px] font-medium leading-[1.3] tracking-[-0.64px] text-ink">
                    {t("greeting")}
                  </h2>
                  <div className="flex flex-col items-start gap-2.5">
                    {suggestedPrompts.map((prompt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="rounded-full border border-hairline/90 bg-[#F2F3F6] px-4 py-2 text-start font-sans text-[13.5px] leading-[1.35] text-ink transition-all duration-200 hover:border-ink/40 hover:bg-surface-blush cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3 pt-2">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={
                          msg.role === "user"
                            ? "max-w-[82%] rounded-[18px] rounded-ee-[4px] bg-ink px-4 py-2.5 font-sans text-[14px] leading-[1.5] text-white"
                            : "max-w-[86%] rounded-[18px] rounded-es-[4px] border border-hairline bg-surface-blush/70 px-4 py-2.5 font-sans text-[14px] leading-[1.55] text-ink"
                        }
                      >
                        {msg.role === "assistant" ? formatReply(msg.text) : msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && !streamStarted && (
                    <div className="flex justify-start">
                      <div className="inline-flex items-center gap-1.5 rounded-[18px] border border-hairline bg-surface-blush/70 px-4 py-3">
                        <span className="size-1.5 animate-pulse rounded-full bg-brand-crimson/70" />
                        <span className="size-1.5 animate-pulse rounded-full bg-brand-crimson/70 [animation-delay:150ms]" />
                        <span className="size-1.5 animate-pulse rounded-full bg-brand-crimson/70 [animation-delay:300ms]" />
                      </div>
                    </div>
                  )}
                  {hasError && (
                    <p role="alert" className="text-[13px] text-ink-muted">
                      {t("error")}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Composer & Footer */}
            <div className="px-4 pb-3.5 pt-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex items-center gap-2 rounded-[14px] border border-hairline bg-white px-3.5 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-colors focus-within:border-ink"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={limitReached}
                  placeholder={t("placeholder")}
                  className="flex-1 bg-transparent font-sans text-[14px] text-ink placeholder:text-ink-muted focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping || limitReached}
                  aria-label={t("send")}
                  className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-ink/70 transition-all hover:bg-ink hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink/70 cursor-pointer"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4"
                    aria-hidden="true"
                  >
                    <path d="M10 15V5M5.5 9.5L10 5l4.5 4.5" />
                  </svg>
                </button>
              </form>

              {/* Disclaimer + Counter */}
              <div className="mt-2 flex items-center justify-between gap-2 px-1 text-[11px] text-ink-muted">
                <span>{t("disclaimer")}</span>
                <span className="shrink-0 font-mono tabular-nums">
                  {userMessageCount}/{MAX_MESSAGES}
                </span>
              </div>

              {/* Powered by ZaakiyV3RSE Footprint */}
              <div className="mt-2.5 flex items-center justify-center gap-1.5 border-t border-hairline/70 pt-2 text-[11px] text-ink-body">
                <span>{t("poweredBy")}</span>
                <span
                  dir="ltr"
                  className="font-anta font-bold tracking-[0.03em] text-black [text-shadow:0.35px_0_0_#000]"
                >
                  ZaakiyV3RSE
                </span>
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.button
            key="chat-trigger"
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 font-display text-[14.5px] font-medium tracking-[-0.32px] text-white shadow-[0_8px_28px_rgba(0,0,0,0.2)] transition-colors hover:bg-black cursor-pointer"
          >
            <SparkleIcon className="size-4 text-brand-crimson" />
            <span>{t("trigger")}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
