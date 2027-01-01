"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type CoachMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChapterOption = {
  id: string;
  title_fr: string;
  title_ar: string;
};

type SavedSession = {
  id: string;
  chapter_id: string | null;
  error_category: string | null;
  messages: unknown;
  created_at: string;
};

const ERROR_CATEGORIES = [
  { id: "methode", fr: "Méthode", ar: "منهجية" },
  { id: "calcul", fr: "Calcul", ar: "حساب" },
  { id: "theoreme", fr: "Théorème", ar: "مبرهنة" },
  { id: "redaction", fr: "Rédaction", ar: "تحرير" },
  { id: "comprehension", fr: "Compréhension", ar: "فهم السؤال" },
] as const;

export default function SocraticCoach({
  profileId,
  chapters,
  locale,
}: {
  profileId: string;
  chapters: ChapterOption[];
  locale: "fr" | "ar";
}) {
  const isRtl = locale === "ar";
  const [chapterId, setChapterId] = useState<string>(chapters[0]?.id ?? "");
  const [errorCategory, setErrorCategory] = useState<string>("methode");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<CoachMessage[]>([]);
  const [pastSessions, setPastSessions] = useState<SavedSession[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!chapterId && chapters[0]) {
      setChapterId(chapters[0].id);
    }
  }, [chapters, chapterId]);

  useEffect(() => {
    let active = true;
    const supabase = createClient();

    async function loadSessions() {
      const { data } = await supabase
        .from("ai_coach_sessions")
        .select("id, chapter_id, error_category, messages, created_at")
        .eq("student_id", profileId)
        .order("created_at", { ascending: false })
        .limit(5);

      if (active && data) {
        setPastSessions(data as SavedSession[]);
      }
    }

    loadSessions();
    return () => {
      active = false;
    };
  }, [profileId]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, sending]);

  function openSavedSession(s: SavedSession) {
    setSessionId(s.id);
    if (s.chapter_id) setChapterId(s.chapter_id);
    if (s.error_category) setErrorCategory(s.error_category);
    const parsed = Array.isArray(s.messages)
      ? (s.messages as CoachMessage[]).filter(
          (m) =>
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string"
        )
      : [];
    setMessages(parsed);
    setError(null);
  }

  function startNewSession() {
    setSessionId(null);
    setMessages([]);
    setError(null);
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    setError(null);
    setSending(true);
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);

    try {
      const res = await fetch("/api/ai/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          chapterId: chapterId || null,
          sessionId,
          errorCategory,
          locale,
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        sessionId?: string | null;
        messages?: CoachMessage[];
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setError(data.error || "Impossible de joindre le Coach IA.");
        setMessages((prev) => prev.slice(0, -1));
        setInput(trimmed);
        return;
      }

      if (data.sessionId) setSessionId(data.sessionId);
      if (Array.isArray(data.messages)) {
        setMessages(data.messages);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply! },
        ]);
      }
    } catch {
      setError("Erreur réseau lors de la connexion au Coach IA.");
      setMessages((prev) => prev.slice(0, -1));
      setInput(trimmed);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-[#C49A45]/45 bg-gradient-to-br from-[#0B192C] via-[#10243E] to-[#0D323A] p-6 text-[#FAF7F0] shadow-lg sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C49A45]/25 pb-4">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5EEAD4]">
            {isRtl ? "مدرب ذكاء اصطناعي سقراطي · خاص بالتلميذ" : "Coach IA Socratique · Sanctuaire Privé"}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[#F3D689]">
            {isRtl
              ? "مرافقة ذكية خطوة بخطوة (دون كشف الحل الجاهز)"
              : "Débloquer un exercice par la réflexion"}
          </h2>
          <p className="mt-1 text-xs text-[#FAF7F0]/75">
            {isRtl
              ? "محادثاتك سرية تماماً ولا يراها الأولياء أو الأساتذة (تُستعمل فقط إحصائيات مجهولة لتحسين الدرس)."
              : "Vos échanges restent strictement privés (RLS). Seules des statistiques anonymisées indiquent à l'enseignant les notions qui bloquent la classe."}
          </p>
        </div>

        <button
          type="button"
          onClick={startNewSession}
          className="rounded-xl border border-[#5EEAD4]/40 bg-[#0F766E]/25 px-3.5 py-1.5 text-xs font-semibold text-[#5EEAD4] transition-colors hover:bg-[#0F766E]/45"
        >
          {isRtl ? "+ جلسة جديدة" : "+ Nouvelle session"}
        </button>
      </div>

      {/* Sélecteur de chapitre + catégorie de blocage */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-[#E8C87D]">
            {isRtl ? "المحور الدراسي" : "Chapitre travaillé"}
          </label>
          <select
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#C49A45]/35 bg-[#081322] px-3 py-2 text-xs text-[#FAF7F0] focus:border-[#5EEAD4] focus:outline-none"
          >
            {chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {isRtl ? c.title_ar : c.title_fr}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-[#E8C87D]">
            {isRtl ? "نوع الصعوبة" : "Où je bloque"}
          </label>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {ERROR_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setErrorCategory(cat.id)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  errorCategory === cat.id
                    ? "bg-[#C49A45] text-[#0B192C]"
                    : "border border-[#C49A45]/30 bg-[#081322]/80 text-[#FAF7F0]/80 hover:border-[#F3D689]"
                }`}
              >
                {isRtl ? cat.ar : cat.fr}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Historique récent cliquable */}
      {pastSessions.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
          <span className="text-[#FAF7F0]/55">
            {isRtl ? "جلسات سابقة :" : "Reprendre :"}
          </span>
          {pastSessions.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => openSavedSession(s)}
              className={`rounded-md border px-2 py-0.5 transition-colors ${
                sessionId === s.id
                  ? "border-[#5EEAD4] bg-[#0F766E]/35 text-[#5EEAD4]"
                  : "border-[#C49A45]/25 bg-[#081322]/60 text-[#FAF7F0]/70 hover:border-[#C49A45]"
              }`}
            >
              {s.error_category || "session"} ·{" "}
              {new Date(s.created_at).toLocaleDateString("fr-FR", {
                day: "2-digit",
                month: "2-digit",
              })}
            </button>
          ))}
        </div>
      )}

      {/* Zone de conversation */}
      <div className="mt-4 max-h-80 space-y-3 overflow-y-auto rounded-2xl border border-[#C49A45]/25 bg-[#071220]/90 p-4">
        {messages.length === 0 ? (
          <div className="space-y-3 py-4 text-center">
            <p className="text-xs text-[#FAF7F0]/75">
              {isRtl
                ? "اشرح سؤالك أو اكتب أول محاولة لك — سيقودك المدرب بأسئلة ذكية حتى تصل إلى البرهان بنفسك."
                : "Explique l'énoncé et montre ce que tu as déjà tenté : le Coach te posera des questions ciblées pour trouver la démonstration toi-même."}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {(isRtl
                ? [
                    "لا أعرف كيف أبدأ البرهان بالتراجع على هذه المتتالية.",
                    "أجد حالة عدم تعيين عند حساب نهاية x·e^(-x) في +∞.",
                  ]
                : [
                    "Je bloque pour dériver f(x) = (x - 1)e^(-2x), je trouve toujours un mauvais signe.",
                    "Comment prouver qu'une suite est convergente sans calculer sa limite tout de suite ?",
                  ]
              ).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setInput(prompt)}
                  className="rounded-xl border border-[#14B8A6]/35 bg-[#0F2C3D]/70 px-3 py-1.5 text-[11px] text-[#5EEAD4] hover:bg-[#0F766E]/35"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                  m.role === "user"
                    ? "bg-[#C49A45] font-medium text-[#0B192C]"
                    : "border border-[#14B8A6]/30 bg-[#10263F] text-[#FAF7F0]"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))
        )}

        {sending && (
          <p className="font-mono text-xs text-[#5EEAD4]">
            {isRtl ? "المدرب يحلّل محاولتك..." : "Le Coach analyse ta démarche..."}
          </p>
        )}
        <div ref={scrollEndRef} />
      </div>

      {error && (
        <p className="mt-3 rounded-xl border border-red-400/40 bg-red-950/50 px-3.5 py-2 text-xs text-red-200">
          {error}
        </p>
      )}

      {/* Saisie */}
      <form onSubmit={handleSend} className="mt-4 flex gap-2.5">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={sending}
          placeholder={
            isRtl
              ? "اكتب سؤالك أو محاولتك الأولى هنا..."
              : "Écris ta démarche ou ton point de blocage..."
          }
          className="flex-1 rounded-xl border border-[#C49A45]/35 bg-[#081322] px-4 py-2.5 text-xs text-[#FAF7F0] placeholder:text-[#FAF7F0]/45 focus:border-[#5EEAD4] focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="btn-prestige-shimmer rounded-xl bg-gradient-to-r from-[#C49A45] to-[#E2BC6B] px-5 py-2.5 text-xs font-semibold text-[#0B192C] disabled:opacity-50"
        >
          {sending ? "..." : isRtl ? "إرسال" : "Demander un indice"}
        </button>
      </form>
    </section>
  );
}
