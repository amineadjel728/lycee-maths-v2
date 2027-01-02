"use client";

import { useState } from "react";
import type { Locale } from "@/lib/site-config";

type VisitorMessage = {
  role: "user" | "assistant";
  content: string;
  sources?: string[];
};

const AI_COPY = {
  ar: {
    title: "المساعد الرسمي للثانوية",
    sub: "متاح دائماً · وثائق رسمية",
    welcome: "مرحباً! اسألني عن القبول، النظام الداخلي، النوادي أو الحياة الدراسية.",
    placeholder: "اكتب سؤالك هنا...",
    send: "إرسال",
    button: "اسأل المساعد IA",
    sources: "المصادر : ",
    suggestions: [
      "كيف يُحسب المعدل الموزون للقبول بعد BEM؟",
      "كيف يعمل النظام الداخلي؟",
      "ما هي النوادي والمواد المتوفرة في الثانوية؟",
    ],
  },
  fr: {
    title: "Assistant Officiel du Lycée",
    sub: "Toujours disponible · RAG",
    welcome: "Bonjour ! Posez vos questions sur les admissions, l’internat, les clubs ou le programme.",
    placeholder: "Posez votre question...",
    send: "Envoyer",
    button: "Assistant IA",
    sources: "Sources : ",
    suggestions: [
      "Comment calculer la moyenne pondérée d’admission ?",
      "Comment fonctionne l’internat hors wilaya ?",
      "Quels clubs et matières propose le lycée ?",
    ],
  },
  en: {
    title: "Official School Assistant",
    sub: "Always available · RAG",
    welcome: "Hello! Ask about admissions, boarding life, student clubs, or our curriculum.",
    placeholder: "Type your question...",
    send: "Send",
    button: "AI Assistant",
    sources: "Sources: ",
    suggestions: [
      "How is the admission weighted average calculated?",
      "How does boarding work for students from other wilayas?",
      "What clubs and subjects are offered?",
    ],
  },
} as const;

export default function FloatingVisitorAi({ locale }: { locale: Locale }) {
  const isRtl = locale === "ar";
  const t = AI_COPY[locale];
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<VisitorMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function ask(rawQuestion: string) {
    const trimmed = rawQuestion.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);
    setQuestion("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: trimmed },
      { role: "assistant", content: "" },
    ]);

    try {
      const res = await fetch("/api/ai/visitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, locale }),
      });

      if (!res.ok || !res.body) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        setError(errData.error || "Assistant indisponible.");
        setMessages((prev) => prev.slice(0, -1));
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload) continue;

          try {
            const evt = JSON.parse(payload) as {
              type?: string;
              text?: string;
              sources?: string[];
              error?: string;
            };

            if (evt.type === "delta" && evt.text) {
              setMessages((prev) => {
                const copy = [...prev];
                const last = copy[copy.length - 1];
                if (last && last.role === "assistant") {
                  copy[copy.length - 1] = {
                    ...last,
                    content: last.content + evt.text,
                  };
                }
                return copy;
              });
            } else if (evt.type === "done" && Array.isArray(evt.sources)) {
              setMessages((prev) => {
                const copy = [...prev];
                const last = copy[copy.length - 1];
                if (last && last.role === "assistant") {
                  copy[copy.length - 1] = { ...last, sources: evt.sources };
                }
                return copy;
              });
            } else if (evt.type === "error" && evt.error) {
              setError(evt.error);
            }
          } catch {
            // Ignore fragment
          }
        }
      }
    } catch {
      setError("Network error. Please try again.");
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`fixed bottom-5 z-[65] ${isRtl ? "left-5" : "right-5"}`}
    >
      {open && (
        <div className="mb-3 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-[#C49A45]/45 bg-[#0B192C] text-[#FAF7F0] shadow-[0_24px_65px_-12px_rgba(3,10,20,0.85)]">
          <div className="flex items-center justify-between border-b border-[#C49A45]/25 bg-gradient-to-r from-[#0B192C] to-[#0F4C4A] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#5EEAD4] shadow-[0_0_8px_#5EEAD4]" />
              <div>
                <p className="text-xs font-semibold text-[#F3D689]">{t.title}</p>
                <p className="font-mono text-[10px] text-[#5EEAD4]">{t.sub}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-[#C49A45]/35 px-2 py-1 text-xs text-[#FAF7F0]/80 hover:bg-[#132944]"
            >
              ✕
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto bg-[#071220] p-4 text-xs">
            {messages.length === 0 ? (
              <div className="space-y-2.5">
                <p className="leading-relaxed text-[#FAF7F0]/75">{t.welcome}</p>
                <div className="flex flex-wrap gap-1.5">
                  {t.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => ask(s)}
                      className="rounded-lg border border-[#C49A45]/35 bg-[#0B192C] px-2.5 py-1.5 text-start text-[11px] text-[#E8C87D] transition-colors hover:border-[#5EEAD4] hover:text-[#5EEAD4]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#C49A45] font-medium text-[#0B192C]"
                        : "border border-[#14B8A6]/30 bg-[#10263F] text-[#FAF7F0]"
                    }`}
                  >
                    {m.content || (loading ? "…" : "")}
                    {m.sources && m.sources.length > 0 && (
                      <p className="mt-2 border-t border-[#C49A45]/20 pt-1.5 font-mono text-[9px] text-[#5EEAD4]">
                        {t.sources}
                        {m.sources.join(" · ")}
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}

            {error && (
              <p className="rounded-lg bg-red-950/60 px-3 py-2 text-[11px] text-red-200">
                {error}
              </p>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(question);
            }}
            className="flex gap-2 border-t border-[#C49A45]/25 bg-[#0B192C] p-3"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={loading}
              placeholder={t.placeholder}
              className="flex-1 rounded-xl border border-[#C49A45]/35 bg-[#071220] px-3 py-2 text-xs text-[#FAF7F0] placeholder:text-[#FAF7F0]/45 focus:border-[#5EEAD4] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="rounded-xl bg-[#C49A45] px-3.5 py-2 text-xs font-semibold text-[#0B192C] hover:bg-[#E2BC6B] disabled:opacity-50"
            >
              {loading ? "…" : t.send}
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="btn-prestige-shimmer flex items-center gap-2.5 rounded-full border border-[#F3D689]/60 bg-gradient-to-r from-[#0B192C] via-[#122B49] to-[#0F5D59] px-4 py-3 text-xs font-semibold text-[#FAF7F0] shadow-[0_14px_35px_-8px_rgba(4,12,24,0.8)] transition-transform hover:scale-105"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C49A45] font-serif text-sm font-bold text-[#0B192C]">
          ✦
        </span>
        <span>{t.button}</span>
      </button>
    </div>
  );
}
