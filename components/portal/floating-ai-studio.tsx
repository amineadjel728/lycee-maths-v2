"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { UserProfile } from "@/components/portal/student-parent-views";
import {
  LYCEE_SUBJECTS,
  POLYVALENT_DIFFICULTIES,
} from "@/lib/subjects";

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
  labelFr: string;
  labelAr: string;
  placeholderFr: string;
  placeholderAr: string;
}> = [
  {
    id: "socratic",
    labelFr: "Coach",
    labelAr: "مدرب",
    placeholderFr: "Explique ton blocage ou ta première tentative...",
    placeholderAr: "اشرح النقطة التي توقفت عندها أو محاولتك...",
  },
  {
    id: "sheet",
    labelFr: "Fiche révision",
    labelAr: "ملخص مراجعة",
    placeholderFr: "Chapitre ou thème de la fiche (ex. Les suites, La Guerre d'Algérie, La conscience...)",
    placeholderAr: "عنوان الدرس المطلوب تلخيصه...",
  },
  {
    id: "quiz",
    labelFr: "Mini-Quiz",
    labelAr: "اختبار سريع",
    placeholderFr: "Sur quel chapitre veux-tu un quiz de 3 questions ?",
    placeholderAr: "حول أي محور تريد اختباراً من 3 أسئلة؟",
  },
  {
    id: "method",
    labelFr: "Plan & Méthode",
    labelAr: "منهجية وخطة",
    placeholderFr: "Ex. Plan de révision 5 jours avant les compos, ou méthode de dissertation...",
    placeholderAr: "مثال: خطة مراجعة قبل الاختبارات أو منهجية المقال...",
  },
];

export default function FloatingAiStudio({
  profile,
  locale,
}: {
  profile: UserProfile;
  locale: "fr" | "ar";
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

  // Écoute les clics directs depuis les cartes "Toutes les matières" du tableau de bord
  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{
        mode?: AiMode;
        subjectId?: string;
        prompt?: string;
      }>;
      if (custom.detail?.mode) setMode(custom.detail.mode);
      if (custom.detail?.subjectId) setSubjectId(custom.detail.subjectId);
      if (custom.detail?.prompt) setInput(custom.detail.prompt);
      setOpen(true);
    };

    window.addEventListener("open-ai-studio", handler);
    return () => window.removeEventListener("open-ai-studio", handler);
  }, []);

  // Historique privé élève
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

  async function sendPrompt(overrideText?: string) {
    const text = (overrideText ?? input).trim();
    if (!text || streaming) return;

    const subjectLabel = isRtl ? selectedSubject.nameAr : selectedSubject.nameFr;
    const historyToSend = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setError(null);
    setStreaming(true);
    setInput("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text, mode, subject: subjectLabel },
      { role: "assistant", content: "", mode, subject: subjectLabel },
    ]);

    try {
      const res = await fetch("/api/ai/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          mode,
          subjectName: `${selectedSubject.nameFr} (${selectedSubject.nameAr})`,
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

  const quickActions =
    mode === "sheet"
      ? isRtl
        ? [
            `أنشئ لي ملخص مراجعة شامل في ${selectedSubject.nameAr} لمستوى ${level}`,
            `أهم القواعد والأخطاء الشائعة في ${selectedSubject.nameAr}`,
          ]
        : [
            `Crée une fiche de révision complète sur un chapitre clé de ${selectedSubject.nameFr} (${level})`,
            `Résume les erreurs les plus fréquentes au Bac en ${selectedSubject.nameFr}`,
          ]
      : mode === "quiz"
      ? isRtl
        ? [`اطرح عليّ 3 أسئلة متدرجة في ${selectedSubject.nameAr} (${level})`]
        : [`Lance un mini-quiz de 3 questions progressives en ${selectedSubject.nameFr} (${level})`]
      : mode === "method"
      ? isRtl
        ? [`أعطني منهجية الإجابة النموذجية في ${selectedSubject.nameAr}`]
        : [`Donne-moi la méthodologie d'examen idéale en ${selectedSubject.nameFr} (${level})`]
      : isRtl
      ? [`أحتاج مساعدة خطوة بخطوة في تمرين ${selectedSubject.nameAr}`]
      : [`Aide-moi étape par étape sur un exercice de ${selectedSubject.nameFr} sans me donner la réponse`];

  return (
    <>
      {/* Bouton flottant permanent en bas de l'écran */}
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
                : "Réduire Studio IA"
              : isRtl
              ? "Studio IA · كل المواد"
              : "Studio IA · Toutes matières"}
          </span>
        </button>
      </div>

      {/* Panneau latéral permanent (Slide-over) */}
      {open && (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className={`fixed bottom-20 z-[65] flex h-[min(78vh,680px)] w-[calc(100vw-2rem)] max-w-lg flex-col overflow-hidden rounded-3xl border border-[#C49A45]/50 bg-[#0B192C] text-[#FAF7F0] shadow-[0_30px_90px_-15px_rgba(3,10,20,0.92)] ${
            isRtl ? "left-4 sm:left-5" : "right-4 sm:right-5"
          }`}
        >
          {/* En-tête Studio */}
          <div className="flex items-center justify-between border-b border-[#C49A45]/25 bg-gradient-to-r from-[#0B192C] via-[#102742] to-[#0F4C4A] px-5 py-3.5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5EEAD4]">
                {isRtl ? "متاح دائماً · كل المواد" : "Studio IA Polyvalent · Streaming"}
              </p>
              <h3 className="text-sm font-semibold text-[#F3D689]">
                {isRtl
                  ? "ملخصات، اختبارات، منهجية ومدرب ذكي"
                  : "Fiches de révision, Quiz, Méthode & Coach"}
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={startNew}
                className="rounded-lg border border-[#5EEAD4]/35 bg-[#0F766E]/25 px-2.5 py-1 text-[11px] font-semibold text-[#5EEAD4] hover:bg-[#0F766E]/45"
              >
                {isRtl ? "+ جديد" : "+ Nouveau"}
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

          {/* Barre des 4 tâches IA */}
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
                {isRtl ? m.labelAr : m.labelFr}
              </button>
            ))}
          </div>

          {/* Sélecteur Toutes Matières + Niveau */}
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

          {/* Historique rapide élève */}
          {profile.role === "student" && pastSessions.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#C49A45]/15 bg-[#091728] px-4 py-1.5 text-[10px]">
              <span className="shrink-0 text-[#FAF7F0]/50">
                {isRtl ? "سابقاً :" : "Récents :"}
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

          {/* Fil de conversation temps réel */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#071220] p-4 text-xs">
            {messages.length === 0 ? (
              <div className="space-y-3 py-4 text-center">
                <p className="text-xs leading-relaxed text-[#FAF7F0]/75">
                  {isRtl
                    ? `اختر مادة من بين 10 مواد ثم اطلب ملخصاً، اختباراً، خطة مراجعة أو توجيهاً خطوة بخطوة.`
                    : `Sélectionne n'importe quelle matière parmi les 10 du programme pour générer une fiche de révision, un mini-quiz, une méthode ou te faire guider.`}
                </p>
                <div className="flex flex-col gap-2">
                  {quickActions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendPrompt(q)}
                      className="rounded-xl border border-[#14B8A6]/35 bg-[#0F2C3D]/70 px-3.5 py-2.5 text-left text-[11px] text-[#5EEAD4] transition-colors hover:bg-[#0F766E]/35"
                    >
                      ✦ {q}
                    </button>
                  ))}
                </div>
              </div>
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

                  {/* Boutons Copier & Imprimer/PDF sur chaque réponse IA */}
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
                        {isRtl ? "طباعة / PDF" : "Imprimer / PDF"}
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

          {/* Zone de saisie */}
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
              placeholder={
                isRtl
                  ? activeModeMeta.placeholderAr
                  : activeModeMeta.placeholderFr
              }
              className="flex-1 rounded-xl border border-[#C49A45]/35 bg-[#071220] px-3.5 py-2.5 text-xs text-[#FAF7F0] placeholder:text-[#FAF7F0]/45 focus:border-[#5EEAD4] focus:outline-none"
            />
            <button
              type="submit"
              disabled={streaming || !input.trim()}
              className="rounded-xl bg-gradient-to-r from-[#C49A45] to-[#E2BC6B] px-4 py-2.5 text-xs font-semibold text-[#0B192C] disabled:opacity-50"
            >
              {streaming ? "…" : isRtl ? "إرسال" : "Lancer"}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
