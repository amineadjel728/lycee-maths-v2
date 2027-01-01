"use client";

import { LYCEE_SUBJECTS } from "@/lib/subjects";

export default function SubjectsHub({ locale }: { locale: "fr" | "ar" }) {
  const isRtl = locale === "ar";

  function launchAi(subjectId: string, mode: "sheet" | "quiz", subjectName: string) {
    const prompt =
      mode === "sheet"
        ? isRtl
          ? `أنشئ لي ملخص مراجعة منظم لأهم محور في ${subjectName}`
          : `Crée une fiche de révision structurée pour un chapitre essentiel de ${subjectName}`
        : isRtl
        ? `اطرح عليّ 3 أسئلة متدرجة في ${subjectName}`
        : `Propose un mini-quiz de 3 questions progressives en ${subjectName}`;

    window.dispatchEvent(
      new CustomEvent("open-ai-studio", {
        detail: { mode, subjectId, prompt },
      })
    );
  }

  return (
    <section className="rounded-3xl border border-[#C49A45]/35 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B192C]/10 pb-4">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
            {isRtl ? "بوابة شاملة لجميع المواد" : "Portail Polyvalent · Programme Complet"}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[#0B192C]">
            {isRtl
              ? "كل مواد الشعبة (الرياضيات، العلوم، اللغات والآداب)"
              : "Toutes mes matières — Révisions & Quiz en 1 clic"}
          </h2>
        </div>
        <span className="rounded-full bg-[#0B192C] px-3 py-1 font-mono text-[10px] text-[#F3D689]">
          10 {isRtl ? "مواد" : "matières"}
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {LYCEE_SUBJECTS.map((subj) => {
          const label = isRtl ? subj.nameAr : subj.nameFr;
          return (
            <div
              key={subj.id}
              className="flex flex-col justify-between rounded-2xl border border-[#0B192C]/10 bg-[#FAF7F0] p-4 transition-all hover:-translate-y-0.5 hover:border-[#C49A45]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B192C]"
                    style={{ backgroundColor: `${subj.color}40` }}
                  >
                    {subj.code}
                  </span>
                  <span className="text-[10px] text-[#64748B]">
                    {isRtl ? subj.groupAr : subj.groupFr}
                  </span>
                </div>
                <p className="mt-2.5 text-xs font-semibold leading-snug text-[#0B192C]">
                  {label}
                </p>
              </div>

              <div className="mt-3 flex gap-1.5 pt-2">
                <button
                  type="button"
                  onClick={() => launchAi(subj.id, "sheet", label)}
                  className="flex-1 rounded-lg bg-[#0B192C] px-2 py-1.5 text-[10px] font-semibold text-[#F3D689] transition-colors hover:bg-[#17355C]"
                >
                  {isRtl ? "ملخص IA" : "Fiche IA"}
                </button>
                <button
                  type="button"
                  onClick={() => launchAi(subj.id, "quiz", label)}
                  className="rounded-lg border border-[#0F766E]/40 bg-white px-2 py-1.5 text-[10px] font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white"
                >
                  Quiz
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
