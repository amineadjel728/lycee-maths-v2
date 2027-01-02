"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { UserProfile } from "@/components/portal/student-parent-views";
import { LYCEE_SUBJECTS, POLYVALENT_DIFFICULTIES } from "@/lib/subjects";
import type { Locale } from "@/lib/site-config";

export type AiMode = "socratic" | "sheet" | "quiz" | "method";

type StudioMessage = {
  role: "user" | "assistant";
  content: string;
  mode?: AiMode;
  subject?: string;
};

type SavedSession = {
  id: string;
  error_category: string | null;
  messages: unknown;
  created_at: string;
};

const MODES: Array<{
  id: AiMode;
  labelAr: string;
  labelFr: string;
  labelEn: string;
  placeholderAr: string;
  placeholderFr: string;
  placeholderEn: string;
}> = [
  {
    id: "socratic",
    labelAr: "مدرب",
    labelFr: "Coach",
    labelEn: "Coach",
    placeholderAr: "اشرح النقطة التي توقفت عندها أو محاولتك...",
    placeholderFr: "Explique ton blocage ou ta première tentative...",
    placeholderEn: "Explain where you are stuck or share your first attempt...",
  },
  {
    id: "sheet",
    labelAr: "ملخص مراجعة",
    labelFr: "Fiche révision",
    labelEn: "Study Sheet",
    placeholderAr: "عنوان الدرس المطلوب تلخيصه...",
    placeholderFr: "Chapitre de la fiche (ex. Arithmétique dans Z, Dipôle RC...)",
    placeholderEn: "Chapter to summarize (e.g. Complex Numbers, RLC...)",
  },
  {
    id: "quiz",
    labelAr: "اختبار سريع",
    labelFr: "Mini-Quiz",
    labelEn: "Mini-Quiz",
    placeholderAr: "حول أي محور تريد اختباراً من 3 أسئلة؟",
    placeholderFr: "Sur quel chapitre veux-tu un quiz Bac de 3 questions ?",
    placeholderEn: "Which chapter do you want a 3-question Bac quiz on?",
  },
  {
    id: "method",
    labelAr: "منهجية وخطة",
    labelFr: "Plan & Méthode",
    labelEn: "Method & Plan",
    placeholderAr: "مثال: خطة مراجعة قبل الاختبارات أو منهجية المقال...",
    placeholderFr: "Ex. Plan de révision ou méthode de dissertation...",
    placeholderEn: "E.g. 5-day revision schedule or exam writing method...",
  },
];

export default function FloatingAiStudio({
  profile,
  locale = "ar",
}: {
  profile: UserProfile;
  locale?: Locale;
}) {
  const isRtl = locale === "ar";
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AiMode>("sheet");
  const [subjectId, setSubjectId] = useState<string>("maths");
  const [level, setLevel] = useState<"1AS" | "2AS" | "3AS">("3AS");
  const [difficulty, setDifficulty] = useState<string>("methode");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<StudioMessage[]>([]);
  const [pastSessions, setPastSessions] = useState<SavedSession[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const selectedSubject =
    LYCEE_SUBJECTS.find((s) => s.id === subjectId) ?? LYCEE_SUBJECTS[0];

  const activeModeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];

  async function sendPrompt(
    overrideText?: string,
    opts?: { mode?: AiMode; subjectId?: string }
  ) {
    const text = (overrideText ?? input).trim();
    if (!text || streaming) return;

    const effectiveMode = opts?.mode ?? mode;
    const effectiveSubj =
      LYCEE_SUBJECTS.find((s) => s.id === (opts?.subjectId ?? subjectId)) ??
      selectedSubject;

    const subjectLabel = isRtl ? effectiveSubj.nameAr : effectiveSubj.nameFr;
    const historyToSend = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setError(null);
    setStreaming(true);
    setInput("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text, mode: effectiveMode, subject: subjectLabel },
      { role: "assistant", content: "", mode: effectiveMode, subject: subjectLabel },
    ]);

    try {
      const res = await fetch("/api/ai/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          mode: effectiveMode,
          subjectName: `${effectiveSubj.nameFr} (${effectiveSubj.nameAr})`,
          level,
          sessionId,
          errorCategory: difficulty,
          history: historyToSend,
          locale,
        }),
      });

      if (!res.ok || !res.body) {
        const errJson = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        setError(errJson.error || "Impossible de joindre le Studio IA.");
        setMessages((prev) => prev.slice(0, -1));
        setInput(text);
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
              sessionId?: string | null;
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
            } else if (evt.type === "done" && evt.sessionId) {
              setSessionId(evt.sessionId);
            } else if (evt.type === "error" && evt.error) {
              setError(evt.error);
            }
          } catch {
            // Ignore fragment
          }
        }
      }
    } catch {
      setError("Erreur réseau lors de la réponse IA.");
      setMessages((prev) => prev.slice(0, -1));
      setInput(text);
    } finally {
      setStreaming(false);
    }
  }

  const sendPromptRef = useRef(sendPrompt);
  sendPromptRef.current = sendPrompt;

  // Écoute les clics directs depuis les unités MEN du Cockpit Élève (avec auto-envoi instantané)
  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{
        mode?: AiMode;
        subjectId?: string;
        prompt?: string;
        autoSend?: boolean;
      }>;
      const nextMode = custom.detail?.mode;
      const nextSubject = custom.detail?.subjectId;
      const nextPrompt = custom.detail?.prompt;

      if (nextMode) setMode(nextMode);
      if (nextSubject) setSubjectId(nextSubject);
      setOpen(true);

      if (nextPrompt && custom.detail?.autoSend) {
        sendPromptRef.current(nextPrompt, {
          mode: nextMode,
          subjectId: nextSubject,
        });
      } else if (nextPrompt) {
        setInput(nextPrompt);
      }
    };

    window.addEventListener("open-ai-studio", handler);
    return () => window.removeEventListener("open-ai-studio", handler);
  }, []);

  useEffect(() => {
    if (profile.role !== "student") return;
    let active = true;
    const supabase = createClient();

    supabase
      .from("ai_coach_sessions")
      .select("id, error_category, messages, created_at")
      .eq("student_id", profile.id)
      .order("created_at", { ascending: false })
      .limit(5)
      .then(({ data }) => {
        if (active && data) setPastSessions(data as SavedSession[]);
      });

    return () => {
      active = false;
    };
  }, [profile.id, profile.role]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, streaming]);

  function startNew() {
    setSessionId(null);
    setMessages([]);
    setError(null);
  }

  function loadSession(s: SavedSession) {
    setSessionId(s.id);
    if (s.error_category) setDifficulty(s.error_category);
    const parsed = Array.isArray(s.messages)
      ? (s.messages as StudioMessage[]).filter(
          (m) =>
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string"
        )
      : [];
    setMessages(parsed);
    setError(null);
  }

  function copyText(text: string, idx: number) {
    navigator.clipboard?.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  }

  function printSheet(content: string, subjectLabel: string) {
    const win = window.open("", "_blank", "width=820,height=900");
    if (!win) return;
    const safeHtml = content
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n/g, "<br/>");
    win.document.write(`
      <html dir="${isRtl ? "rtl" : "ltr"}">
        <head>
          <title>Fiche de révision — ${subjectLabel}</title>
          <style>
            body { font-family: system-ui, sans-serif; color: #0B192C; padding: 36px; line-height: 1.65; max-width: 740px; margin: auto; }
            .head { border-bottom: 2px solid #C49A45; padding-bottom: 12px; margin-bottom: 20px; }
            .sub { color: #0F766E; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; }
            h1 { margin: 4px 0 0; font-size: 22px; }
            .box { font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="head">
            <div class="sub">Lycée Régional des Mathématiques Sadek Hamani · Constantine</div>
            <h1>${subjectLabel} — ${level}</h1>
          </div>
          <div class="box">${safeHtml}</div>
          <script>window.onload = () => window.print();</script>
        </body>
      </html>
    `);
    win.document.close();
  }

  const placeholderText =
    locale === "ar"
      ? activeModeMeta.placeholderAr
      : locale === "en"
      ? activeModeMeta.placeholderEn
      : activeModeMeta.placeholderFr;

  return (
    <>
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className={`fixed bottom-5 z-[65] ${isRtl ? "left-5" : "right-5"}`}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="btn-prestige-shimmer flex items-center gap-2.5 rounded-full border border-[#F3D689]/70 bg-gradient-to-r from-[#0B192C] via-[#122B49] to-[#0F6962] px-4 py-3 text-xs font-semibold text-[#FAF7F0] shadow-[0_18px_40px_-10px_rgba(4,12,24,0.85)] transition-transform hover:scale-105"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C49A45] font-serif text-sm font-bold text-[#0B192C]">
            ✦
          </span>
          <span>
            {open
              ? isRtl
                ? "إخفاء Studio IA"
                : locale === "en"
                ? "Hide AI Studio"
                : "Réduire Studio IA"
              : isRtl
              ? "Studio IA · كل المواد"
              : locale === "en"
              ? "AI Studio · All Subjects"
              : "Studio IA · Toutes matières"}
          </span>
        </button>
      </div>

      {open && (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className={`fixed bottom-20 z-[65] flex h-[min(78vh,680px)] w-[calc(100vw-2rem)] max-w-lg flex-col overflow-hidden rounded-3xl border border-[#C49A45]/50 bg-[#0B192C] text-[#FAF7F0] shadow-[0_30px_90px_-15px_rgba(3,10,20,0.92)] ${
            isRtl ? "left-4 sm:left-5" : "right-4 sm:right-5"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#C49A45]/25 bg-gradient-to-r from-[#0B192C] via-[#102742] to-[#0F4C4A] px-5 py-3.5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5EEAD4]">
                {isRtl
                  ? "متاح دائماً · كل المواد"
                  : locale === "en"
                  ? "Always Available · Streaming"
                  : "Studio IA Polyvalent · Streaming"}
              </p>
              <h3 className="text-sm font-semibold text-[#F3D689]">
                {isRtl
                  ? "ملخصات، اختبارات، منهجية ومدرب ذكي"
                  : locale === "en"
                  ? "Study Sheets, Quizzes, Method & Coach"
                  : "Fiches de révision, Quiz, Méthode & Coach"}
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={startNew}
                className="rounded-lg border border-[#5EEAD4]/35 bg-[#0F766E]/25 px-2.5 py-1 text-[11px] font-semibold text-[#5EEAD4] hover:bg-[#0F766E]/45"
              >
                {isRtl ? "+ جديد" : locale === "en" ? "+ New" : "+ Nouveau"}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-[#C49A45]/35 px-2.5 py-1 text-xs text-[#FAF7F0]/80 hover:bg-[#132944]"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5 border-b border-[#C49A45]/20 bg-[#081525] p-2.5">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`rounded-xl px-2 py-2 text-[11px] font-semibold transition-all ${
                  mode === m.id
                    ? "bg-[#C49A45] text-[#0B192C] shadow-sm"
                    : "bg-[#10243C] text-[#FAF7F0]/75 hover:text-[#FAF7F0]"
                }`}
              >
                {locale === "ar"
                  ? m.labelAr
                  : locale === "en"
                  ? m.labelEn
                  : m.labelFr}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-[#C49A45]/20 bg-[#0B192C] px-4 py-2.5 text-xs">
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="flex-1 rounded-xl border border-[#C49A45]/35 bg-[#071220] px-3 py-1.5 text-xs text-[#FAF7F0] focus:border-[#5EEAD4] focus:outline-none"
            >
              {LYCEE_SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {isRtl ? s.nameAr : s.nameFr}
                </option>
              ))}
            </select>

            <div className="flex overflow-hidden rounded-xl border border-[#C49A45]/35 bg-[#071220]">
              {(["1AS", "2AS", "3AS"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`px-2.5 py-1.5 font-mono text-[10px] font-semibold ${
                    level === lvl
                      ? "bg-[#0F766E] text-white"
                      : "text-[#FAF7F0]/70 hover:text-white"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            {mode === "socratic" && (
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full rounded-xl border border-[#C49A45]/25 bg-[#071220] px-3 py-1.5 text-[11px] text-[#E8C87D]"
              >
                {POLYVALENT_DIFFICULTIES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {isRtl ? `الصعوبة : ${d.ar}` : `Point travaillé : ${d.fr}`}
                  </option>
                ))}
              </select>
            )}
          </div>

          {profile.role === "student" && pastSessions.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#C49A45]/15 bg-[#091728] px-4 py-1.5 text-[10px]">
              <span className="shrink-0 text-[#FAF7F0]/50">
                {isRtl ? "سابقاً :" : locale === "en" ? "Recent:" : "Récents :"}
              </span>
              {pastSessions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => loadSession(s)}
                  className={`shrink-0 rounded-md border px-2 py-0.5 ${
                    sessionId === s.id
                      ? "border-[#5EEAD4] bg-[#0F766E]/35 text-[#5EEAD4]"
                      : "border-[#C49A45]/25 text-[#FAF7F0]/70"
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

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#071220] p-4 text-xs">
            {messages.length === 0 ? (
              <p className="py-6 text-center text-xs leading-relaxed text-[#FAF7F0]/75">
                {isRtl
                  ? "انقر على أي وحدة من المنهاج الرسمي أو اكتب طلبك هنا لإنشاء ملخص، اختبار أو جلسة تدريب."
                  : locale === "en"
                  ? "Click any chapter in your MEN syllabus or ask here to generate a study sheet, Bac quiz, or Socratic coaching."
                  : "Clique sur n’importe quel chapitre du programme officiel ou écris ta demande ici pour générer une fiche, un quiz Bac ou un guidage."}
              </p>
            ) : (
              messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[92%] whitespace-pre-wrap rounded-2xl px-4 py-3 leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#C49A45] font-medium text-[#0B192C]"
                        : "border border-[#14B8A6]/30 bg-[#10263F] text-[#FAF7F0]"
                    }`}
                  >
                    {m.content || (streaming ? "…" : "")}
                  </div>

                  {m.role === "assistant" && m.content.length > 20 && !streaming && (
                    <div className="mt-1.5 flex items-center gap-2 px-1">
                      <button
                        type="button"
                        onClick={() => copyText(m.content, idx)}
                        className="rounded-md border border-[#C49A45]/30 px-2 py-0.5 text-[10px] text-[#E8C87D] hover:bg-[#132944]"
                      >
                        {copiedIdx === idx
                          ? isRtl
                            ? "✓ تم النسخ"
                            : "✓ Copié"
                          : isRtl
                          ? "نسخ"
                          : locale === "en"
                          ? "Copy"
                          : "Copier"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          printSheet(
                            m.content,
                            m.subject || selectedSubject.nameFr
                          )
                        }
                        className="rounded-md border border-[#5EEAD4]/35 px-2 py-0.5 text-[10px] text-[#5EEAD4] hover:bg-[#0F766E]/30"
                      >
                        {isRtl ? "طباعة / PDF" : locale === "en" ? "Print / PDF" : "Imprimer / PDF"}
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
            <div ref={endRef} />
          </div>

          {error && (
            <div className="bg-red-950/70 px-4 py-2 text-[11px] text-red-200">
              {error}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt();
            }}
            className="flex gap-2 border-t border-[#C49A45]/25 bg-[#0B192C] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={streaming}
              placeholder={placeholderText}
              className="flex-1 rounded-xl border border-[#C49A45]/35 bg-[#071220] px-3.5 py-2.5 text-xs text-[#FAF7F0] placeholder:text-[#FAF7F0]/45 focus:border-[#5EEAD4] focus:outline-none"
            />
            <button
              type="submit"
              disabled={streaming || !input.trim()}
              className="rounded-xl bg-gradient-to-r from-[#C49A45] to-[#E2BC6B] px-4 py-2.5 text-xs font-semibold text-[#0B192C] disabled:opacity-50"
            >
              {streaming ? "…" : isRtl ? "إرسال" : locale === "en" ? "Send" : "Lancer"}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
