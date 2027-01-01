"use client";

import { useState } from "react";

export default function VisitorAiBox({ locale }: { locale: "fr" | "ar" }) {
  const isRtl = locale === "ar";
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [sources, setSources] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const suggestions = isRtl
    ? [
        "ما هي شروط القبول بعد شهادة التعليم المتوسط؟",
        "هل يوفر الثانوية نظاماً داخلياً للتلاميذ من خارج الولاية؟",
        "أين تقع الثانوية الجهوية للرياضيات؟",
      ]
    : [
        "Comment intégrer le lycée après le BEM ?",
        "Comment fonctionne l'internat pour les élèves hors wilaya ?",
        "Où se situe exactement l'établissement ?",
      ];

  async function askAssistant(qText: string) {
    const trimmed = qText.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);
    setQuestion(trimmed);

    try {
      const res = await fetch("/api/ai/visitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, locale }),
      });

      const data = (await res.json()) as {
        answer?: string;
        sources?: string[];
        error?: string;
      };

      if (!res.ok || !data.answer) {
        setError(data.error || "Assistant indisponible pour le moment.");
        return;
      }

      setAnswer(data.answer);
      setSources(Array.isArray(data.sources) ? data.sources : []);
    } catch {
      setError("Erreur réseau. Réessayez dans un instant.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-[#C49A45]/40 bg-gradient-to-br from-[#0B192C] to-[#0E3138] p-6 text-[#FAF7F0] shadow-md">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5EEAD4]">
            {isRtl ? "مساعد ذكي موثّق (RAG)" : "Assistant IA Officiel (RAG)"}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#F3D689]">
            {isRtl
              ? "اطرح سؤالك حول القبول والنظام الداخلي"
              : "Posez une question aux documents du lycée"}
          </h3>
        </div>
        <span className="h-2.5 w-2.5 rounded-full bg-[#5EEAD4] shadow-[0_0_8px_#5EEAD4]" />
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => askAssistant(s)}
            className="rounded-lg border border-[#C49A45]/30 bg-[#081322]/75 px-2.5 py-1 text-[11px] text-[#FAF7F0]/85 transition-colors hover:border-[#5EEAD4] hover:text-[#5EEAD4]"
          >
            {s}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          askAssistant(question);
        }}
        className="mt-4 flex gap-2"
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          disabled={loading}
          placeholder={
            isRtl
              ? "اكتب سؤالك هنا..."
              : "Ex. Quels documents préparer pour l'internat ?"
          }
          className="flex-1 rounded-xl border border-[#C49A45]/35 bg-[#081322] px-3.5 py-2 text-xs text-[#FAF7F0] placeholder:text-[#FAF7F0]/45 focus:border-[#5EEAD4] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="rounded-xl bg-[#C49A45] px-4 py-2 text-xs font-semibold text-[#0B192C] transition-colors hover:bg-[#E2BC6B] disabled:opacity-50"
        >
          {loading ? "..." : isRtl ? "اسأل" : "Demander"}
        </button>
      </form>

      {error && (
        <p className="mt-3 rounded-xl bg-red-950/60 px-3 py-2 text-xs text-red-200">
          {error}
        </p>
      )}

      {answer && (
        <div className="mt-4 rounded-2xl border border-[#14B8A6]/35 bg-[#081525]/90 p-4 text-xs leading-relaxed text-[#FAF7F0]/95">
          <p className="whitespace-pre-wrap">{answer}</p>
          {sources.length > 0 && (
            <p className="mt-2.5 border-t border-[#C49A45]/20 pt-2 font-mono text-[10px] text-[#5EEAD4]">
              {isRtl ? "المصادر الرسمية : " : "Sources officielles : "}
              {sources.join(" · ")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
