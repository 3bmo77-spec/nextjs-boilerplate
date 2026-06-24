"use client";

import { useRef, useState, useEffect } from "react";
import { Sparkles, Send, User2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useProfile } from "@/lib/profile-store";
import { generateAssistantReply, getSuggestedPrompts } from "@/lib/assistant";
import { useLocale } from "@/lib/i18n/locale";

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function AssistantPage() {
  const { profile } = useProfile();
  const { t, lang } = useLocale();
  const suggestions = getSuggestedPrompts(lang).slice(0, 4);
  const greeting: ChatMsg = {
    id: "greet",
    role: "assistant",
    content: t("assistant.intro"),
  };
  const [messages, setMessages] = useState<ChatMsg[]>([greeting]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  // حدّث رسالة الترحيب عند تبديل اللغة (طالما لم تبدأ المحادثة)
  useEffect(() => {
    setMessages((m) =>
      m.length === 1 && m[0].id === "greet"
        ? [{ ...m[0], content: t("assistant.intro") }]
        : m
    );
  }, [lang, t]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    // محاكاة رد المساعد — يُستبدل لاحقًا باستدعاء نموذج LLM فعلي.
    setTimeout(() => {
      const reply: ChatMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: generateAssistantReply(trimmed, profile, lang),
      };
      setMessages((m) => [...m, reply]);
      setTyping(false);
    }, 650);
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-12rem)] max-w-3xl flex-col">
      {/* الترويسة */}
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-600 text-white shadow-soft">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-ink">
            {t("assistant.title")}
          </h1>
          <p className="text-xs text-ink-muted">{t("assistant.subtitle")}</p>
        </div>
      </div>

      {/* الرسائل */}
      <div className="flex-1 space-y-4 overflow-y-auto rounded-2xl border border-border bg-surface p-4 shadow-soft sm:p-6">
        {messages.map((m) => (
          <Bubble key={m.id} msg={m} />
        ))}
        {typing && (
          <div className="flex items-center gap-2 text-sm text-ink-muted">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-600">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="flex gap-1">
              <Dot /> <Dot /> <Dot />
            </span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* اقتراحات سريعة */}
      {messages.length <= 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="rounded-full border border-brand-200 bg-surface px-3.5 py-1.5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-50"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* صندوق الإدخال */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mt-3 flex items-center gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("assistant.inputPlaceholder")}
          className="h-12 flex-1 rounded-2xl border border-border bg-surface px-4 text-sm text-ink shadow-soft outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-700 text-white shadow-soft transition-colors hover:bg-brand-800 disabled:opacity-40"
          aria-label={t("assistant.send")}
        >
          <Send className={cn("h-5 w-5", lang === "ar" && "-scale-x-100")} />
        </button>
      </form>
    </div>
  );
}

function Bubble({ msg }: { msg: ChatMsg }) {
  const isUser = msg.role === "user";
  return (
    <div
      className={cn(
        "flex items-start gap-2.5",
        isUser && "flex-row-reverse"
      )}
    >
      <span
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-xl",
          isUser ? "bg-sand-200 text-ink-soft" : "bg-brand-100 text-brand-600"
        )}
      >
        {isUser ? <User2 className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
      </span>
      <div
        className={cn(
          "max-w-[80%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "rounded-tr-sm bg-brand-700 text-white"
            : "rounded-tl-sm bg-sand-50 text-ink-soft"
        )}
      >
        {msg.content}
      </div>
    </div>
  );
}

function Dot() {
  return (
    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-400 [animation-delay:0ms]" />
  );
}
