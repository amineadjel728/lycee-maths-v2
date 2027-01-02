"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import StudentExcellenceHub from "@/components/portal/student-excellence-hub";




export type UserProfile = {
  id: string;
  role: "student" | "parent" | "teacher" | "admin";
  admin_subrole: string | null;
  full_name: string;
  email: string;
  class_id: string | null;
  locale: "fr" | "ar";
  out_of_office: boolean;
  office_hours: string | null;
};

type SubScore = { label: string; score: number; max: number };

type GradeItem = {
  id: string;
  assessment_id: string;
  total_score: number | null;
  sub_scores: SubScore[];
  error_tags: string[];
  is_revealed: boolean;
  teacher_comment: string | null;
};

type AssessmentItem = {
  id: string;
  title: string;
  exam_date: string;
  max_score: number;
  coefficient: number;
  subject_id: string;
};

type SubjectItem = {
  id: string;
  name_fr: string;
  name_ar: string;
  coefficient: number;
  class_id: string;
  teacher_id: string | null;
};

type ChapterItem = {
  id: string;
  subject_id: string;
  title_fr: string;
  title_ar: string;
  order_index: number;
  is_completed: boolean;
  parent_summary_fr: string | null;
  parent_summary_ar: string | null;
};

type HomeworkItem = {
  id: string;
  subject_id: string;
  title: string;
  description: string | null;
  due_date: string;
};

type ErrorNoteItem = {
  id: string;
  error_type: string;
  note: string;
  next_revision_date: string | null;
  is_resolved: boolean;
  created_at: string;
};

type QaItem = {
  id: string;
  chapter_id: string;
  question: string;
  answer: string | null;
  is_pinned: boolean;
  created_at: string;
};

type AnnouncementItem = {
  id: string;
  title_fr: string;
  title_ar: string | null;
  content_fr: string;
  content_ar: string | null;
  category: string;
  created_at: string;
};

type OutingItem = {
  id: string;
  start_time: string;
  end_time: string;
  destination: string;
  status: "pending" | "approved" | "rejected";
};

type ParentRequestItem = {
  id: string;
  category: string;
  message: string;
  meeting_mode: string | null;
  jitsi_room_url: string | null;
  status: "pending" | "confirmed" | "closed";
  created_at: string;
};

type AbsenceItem = {
  id: string;
  absence_date: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
};

/* ============================================================================
   1. ESPACE ÉLÈVE
   ============================================================================ */
export function StudentView({
  profile,
  locale,
}: {
  profile: UserProfile;
  locale: "fr" | "ar";
}) {
  const isRtl = locale === "ar";
  const [loading, setLoading] = useState(true);
  const [className, setClassName] = useState<string>("");
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [chapters, setChapters] = useState<ChapterItem[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, "mastered" | "review" | "stuck">>({});
  const [assessments, setAssessments] = useState<Record<string, AssessmentItem>>({});
  const [grades, setGrades] = useState<GradeItem[]>([]);
  const [homework, setHomework] = useState<HomeworkItem[]>([]);
  const [hwDoneMap, setHwDoneMap] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<ErrorNoteItem[]>([]);
  const [qaList, setQaList] = useState<QaItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);

  // Formulaires élève
  const [newErrorType, setNewErrorType] = useState("calcul");
  const [newErrorNote, setNewErrorNote] = useState("");
  const [newQuestion, setNewQuestion] = useState("");
  const [selectedChapterId, setSelectedChapterId] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    const supabase = createClient();

    async function load() {
      try {
        const [
          clsRes,
          subjRes,
          chapRes,
          progRes,
          assessRes,
          gradeRes,
          hwRes,
          hwStatRes,
          errRes,
          qaRes,
          annRes,
        ] = await Promise.all([
          profile.class_id
            ? supabase.from("classes").select("name").eq("id", profile.class_id).maybeSingle()
            : Promise.resolve({ data: null }),
          supabase.from("subjects").select("*").order("coefficient", { ascending: false }),
          supabase.from("chapters").select("*").order("order_index", { ascending: true }),
          supabase.from("student_chapter_progress").select("chapter_id, status").eq("student_id", profile.id),
          supabase.from("assessments").select("id, title, exam_date, max_score, coefficient, subject_id"),
          supabase.from("grades").select("*").eq("student_id", profile.id),
          supabase.from("homework").select("*").order("due_date", { ascending: true }),
          supabase.from("student_homework_status").select("homework_id, is_done").eq("student_id", profile.id),
          supabase.from("error_notebook").select("*").eq("student_id", profile.id).order("created_at", { ascending: false }),
          supabase.from("qa_threads").select("*").order("is_pinned", { ascending: false }).order("created_at", { ascending: false }),
          supabase.from("announcements_incidents").select("*").order("created_at", { ascending: false }).limit(3),
        ]);

        if (!active) return;
        if (clsRes.data) setClassName(clsRes.data.name);
        if (subjRes.data) setSubjects(subjRes.data);
        if (chapRes.data) {
          setChapters(chapRes.data);
          if (chapRes.data[0]) setSelectedChapterId(chapRes.data[0].id);
        }
        if (progRes.data) {
          const map: Record<string, "mastered" | "review" | "stuck"> = {};
          progRes.data.forEach((p) => {
            map[p.chapter_id] = p.status as "mastered" | "review" | "stuck";
          });
          setProgressMap(map);
        }
        if (assessRes.data) {
          const amap: Record<string, AssessmentItem> = {};
          assessRes.data.forEach((a) => {
            amap[a.id] = a;
          });
          setAssessments(amap);
        }
        if (gradeRes.data) setGrades(gradeRes.data as GradeItem[]);
        if (hwRes.data) setHomework(hwRes.data);
        if (hwStatRes.data) {
          const hmap: Record<string, boolean> = {};
          hwStatRes.data.forEach((h) => {
            hmap[h.homework_id] = Boolean(h.is_done);
          });
          setHwDoneMap(hmap);
        }
        if (errRes.data) setNotes(errRes.data);
        if (qaRes.data) setQaList(qaRes.data);
        if (annRes.data) setAnnouncements(annRes.data);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [profile.id, profile.class_id]);

  async function revealGrade(gradeId: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("grades")
      .update({ is_revealed: true })
      .eq("id", gradeId);
    if (!error) {
      setGrades((prev) =>
        prev.map((g) => (g.id === gradeId ? { ...g, is_revealed: true } : g))
      );
    }
  }

  async function updateChapterStatus(chapterId: string, status: "mastered" | "review" | "stuck") {
    setProgressMap((prev) => ({ ...prev, [chapterId]: status }));
    const supabase = createClient();
    await supabase.from("student_chapter_progress").upsert(
      { student_id: profile.id, chapter_id: chapterId, status },
      { onConflict: "student_id,chapter_id" }
    );
  }

  async function toggleHomework(hwId: string) {
    const next = !hwDoneMap[hwId];
    setHwDoneMap((prev) => ({ ...prev, [hwId]: next }));
    const supabase = createClient();
    await supabase.from("student_homework_status").upsert(
      { student_id: profile.id, homework_id: hwId, is_done: next },
      { onConflict: "student_id,homework_id" }
    );
  }

  async function addErrorNote(e: React.FormEvent) {
    e.preventDefault();
    if (!newErrorNote.trim()) return;
    setSaving(true);
    try {
      const supabase = createClient();
      const { data } = await supabase
        .from("error_notebook")
        .insert({
          student_id: profile.id,
          error_type: newErrorType,
          note: newErrorNote.trim(),
        })
        .select("*")
        .single();
      if (data) {
        setNotes((prev) => [data as ErrorNoteItem, ...prev]);
        setNewErrorNote("");
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleErrorResolved(note: ErrorNoteItem) {
    const next = !note.is_resolved;
    setNotes((prev) =>
      prev.map((n) => (n.id === note.id ? { ...n, is_resolved: next } : n))
    );
    const supabase = createClient();
    await supabase
      .from("error_notebook")
      .update({ is_resolved: next })
      .eq("id", note.id);
  }

  async function postQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!newQuestion.trim() || !profile.class_id || !selectedChapterId) return;
    setSaving(true);
    try {
      const supabase = createClient();
      const { data } = await supabase
        .from("qa_threads")
        .insert({
          chapter_id: selectedChapterId,
          class_id: profile.class_id,
          author_id: profile.id,
          question: newQuestion.trim(),
        })
        .select("*")
        .single();
      if (data) {
        setQaList((prev) => [data as QaItem, ...prev]);
        setNewQuestion("");
      }
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="py-16 text-center text-sm text-[#475569]">
        {isRtl ? "جارٍ تحميل فضاء التلميذ..." : "Chargement de votre espace élève..."}
      </div>
    );
  }

  const subjectMap: Record<string, SubjectItem> = {};
  subjects.forEach((s) => {
    subjectMap[s.id] = s;
  });

  const masteredCount = chapters.filter((c) => progressMap[c.id] === "mastered").length;
  const hwDoneCount = homework.filter((h) => hwDoneMap[h.id]).length;

  return (
    <div className="space-y-8">
      {/* Bandeau résumé élève */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#C49A45]/35 bg-[#0B192C] p-5 text-[#FAF7F0] shadow-md">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#5EEAD4]">
            {isRtl ? "القسم" : "Classe"}
          </p>
          <p className="mt-1.5 text-lg font-semibold text-[#F3D689]">
            {className || "3AS Maths"}
          </p>
        </div>
        <div className="rounded-2xl border border-[#0F766E]/25 bg-white p-5 shadow-sm">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#0F766E]">
            {isRtl ? "المحاور المتقنة" : "Chapitres maîtrisés"}
          </p>
          <p className="mt-1.5 text-2xl font-bold text-[#0B192C]">
            {masteredCount} / {chapters.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#1D4E89]/25 bg-white p-5 shadow-sm">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#1D4E89]">
            {isRtl ? "الواجبات المنجزة" : "Devoirs terminés"}
          </p>
          <p className="mt-1.5 text-2xl font-bold text-[#0B192C]">
            {hwDoneCount} / {homework.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#B85D3B]/25 bg-white p-5 shadow-sm">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#B85D3B]">
            {isRtl ? "دفتر الأخطاء الخاص" : "Carnet d’erreurs privé"}
          </p>
          <p className="mt-1.5 text-2xl font-bold text-[#0B192C]">{notes.length}</p>
        </div>
      </div>

      {/* Section 1 : Notes avec révélation progressive anti-stress */}
      <section className="rounded-3xl border border-[#C49A45]/35 bg-white p-6 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B192C]/10 pb-4">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A742B]">
              {isRtl ? "التقييمات والنتائج" : "Évaluations & Copies"}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-[#0B192C]">
              {isRtl ? "كشف العلامات المتدرج (بدون توتر)" : "Mes résultats — Révélation progressive"}
            </h2>
          </div>
          <span className="rounded-full bg-[#0F766E]/10 px-3 py-1 text-[11px] font-semibold text-[#0F766E]">
            {isRtl ? "معزول بالكامل" : "Confidentiel · RLS actif"}
          </span>
        </div>

        <div className="mt-5 space-y-4">
          {grades.length === 0 ? (
            <p className="text-sm text-[#64748B]">
              {isRtl ? "لا توجد علامات منشورة بعد." : "Aucune note publiée pour le moment."}
            </p>
          ) : (
            grades.map((grade) => {
              const assess = assessments[grade.assessment_id];
              return (
                <div
                  key={grade.id}
                  className="overflow-hidden rounded-2xl border border-[#0B192C]/12 bg-[#FAF7F0] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-semibold text-[#0B192C]">
                        {assess?.title || "Évaluation"}
                      </h3>
                      {assess && (
                        <p className="mt-0.5 text-xs text-[#64748B]">
                          {assess.exam_date} · Coef. {assess.coefficient}
                        </p>
                      )}
                    </div>

                    {!grade.is_revealed ? (
                      <button
                        type="button"
                        onClick={() => revealGrade(grade.id)}
                        className="btn-prestige-shimmer rounded-xl bg-gradient-to-r from-[#0B192C] to-[#0F766E] px-4 py-2 text-xs font-semibold text-[#FAF7F0] shadow-md transition-transform hover:scale-[1.02]"
                      >
                        {isRtl ? "اكشف علامتي الآن" : "Dévoiler ma note"}
                      </button>
                    ) : (
                      <div className="rounded-xl bg-[#0B192C] px-4 py-2 text-center">
                        <span className="font-mono text-xl font-bold text-[#F3D689]">
                          {grade.total_score}
                        </span>
                        <span className="font-mono text-xs text-[#FAF7F0]/70">
                          /{assess?.max_score ?? 20}
                        </span>
                      </div>
                    )}
                  </div>

                  {!grade.is_revealed ? (
                    <div className="mt-4 rounded-xl border border-dashed border-[#C49A45]/50 bg-white/70 p-4 text-center backdrop-blur-md">
                      <p className="text-xs font-medium text-[#475569]">
                        {isRtl
                          ? "العلامة والتفاصيل محجوبة مؤقتاً لتفادي التوتر. انقر على «اكشف علامتي» عندما تكون مستعداً."
                          : "Votre note et le détail par exercice sont volontairement voilés. Cliquez sur « Dévoiler ma note » lorsque vous êtes prêt."}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-4">
                      {Array.isArray(grade.sub_scores) && grade.sub_scores.length > 0 && (
                        <div className="grid gap-2.5 sm:grid-cols-3">
                          {grade.sub_scores.map((sub, i) => (
                            <div
                              key={i}
                              className="rounded-xl border border-[#0B192C]/10 bg-white px-3.5 py-2.5"
                            >
                              <p className="text-[11px] text-[#475569]">{sub.label}</p>
                              <p className="mt-1 font-mono text-sm font-bold text-[#0F766E]">
                                {sub.score} / {sub.max}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {grade.teacher_comment && (
                        <p className="rounded-xl border border-[#C49A45]/30 bg-white px-4 py-3 text-xs leading-relaxed text-[#0B192C]">
                          <span className="font-semibold text-[#9A742B]">
                            {isRtl ? "ملاحظة الأستاذ : " : "Commentaire professeur : "}
                          </span>
                          {grade.teacher_comment}
                        </p>
                      )}

                      {grade.error_tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {grade.error_tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-[#B85D3B]/12 px-2.5 py-1 font-mono text-[11px] text-[#B85D3B]"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Section 2 : Progression Chapitres + Devoirs */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-[#0F766E]/25 bg-white p-6 shadow-sm lg:col-span-7">
          <h2 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "تقدم المحاور الدراسية" : "Progression par chapitre"}
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            {isRtl
              ? "حدد مستوى تحكمك في كل محور لتنظيم مراجعتك."
              : "Auto-évaluez chaque chapitre : votre suivi est sauvegardé en temps réel."}
          </p>

          <div className="mt-4 space-y-3">
            {chapters.map((ch) => {
              const subj = subjectMap[ch.subject_id];
              const current = progressMap[ch.id] || "review";
              return (
                <div
                  key={ch.id}
                  className="rounded-2xl border border-[#0B192C]/10 bg-[#FAF7F0] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold text-[#0F766E]">
                        {subj ? (isRtl ? subj.name_ar : subj.name_fr) : ""}
                      </p>
                      <p className="text-sm font-semibold text-[#0B192C]">
                        {isRtl ? ch.title_ar : ch.title_fr}
                      </p>
                    </div>
                    <div className="flex gap-1.5">
                      {(
                        [
                          { id: "mastered", fr: "Maîtrisé", ar: "متقن", active: "bg-[#0F766E] text-white" },
                          { id: "review", fr: "À revoir", ar: "للمراجعة", active: "bg-[#C49A45] text-[#0B192C]" },
                          { id: "stuck", fr: "Bloqué", ar: "صعوبة", active: "bg-[#B85D3B] text-white" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateChapterStatus(ch.id, opt.id)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all ${
                            current === opt.id
                              ? opt.active
                              : "border border-[#0B192C]/15 bg-white text-[#475569] hover:border-[#0B192C]"
                          }`}
                        >
                          {isRtl ? opt.ar : opt.fr}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-[#1D4E89]/25 bg-white p-6 shadow-sm lg:col-span-5">
          <h2 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "الواجبات المنزلية" : "Devoirs à faire"}
          </h2>
          <div className="mt-4 space-y-3">
            {homework.map((hw) => {
              const done = Boolean(hwDoneMap[hw.id]);
              return (
                <label
                  key={hw.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                    done
                      ? "border-[#0F766E]/35 bg-[#0F766E]/6"
                      : "border-[#0B192C]/10 bg-[#FAF7F0]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleHomework(hw.id)}
                    className="mt-1 h-4 w-4 accent-[#0F766E]"
                  />
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        done ? "line-through text-[#64748B]" : "text-[#0B192C]"
                      }`}
                    >
                      {hw.title}
                    </p>
                    {hw.description && (
                      <p className="mt-1 text-xs text-[#475569]">{hw.description}</p>
                    )}
                    <p className="mt-2 font-mono text-[10px] font-semibold text-[#B85D3B]">
                      {isRtl ? "آخر أجل : " : "Pour le : "}
                      {hw.due_date}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </section>
      </div>

<StudentExcellenceHub
  profileId={profile.id}
  studentName={profile.full_name}
  locale={locale}
/>


      {/* Section 3 : Carnet d'erreurs STRICTEMENT PRIVÉ + Fil Q&A Classe */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-[#B85D3B]/30 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-[#0B192C]">
              {isRtl ? "دفتر الأخطاء الشخصي (سري)" : "Mon carnet d’erreurs"}
            </h2>
            <span className="rounded-full bg-[#B85D3B]/12 px-2.5 py-0.5 text-[10px] font-semibold text-[#B85D3B]">
              {isRtl ? "مرئي لك فقط" : "Sanctuaire privé · 100% élève"}
            </span>
          </div>

          <form onSubmit={addErrorNote} className="mt-4 space-y-3">
            <div className="flex gap-2">
              <select
                value={newErrorType}
                onChange={(e) => setNewErrorType(e.target.value)}
                className="rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2 text-xs font-medium text-[#0B192C]"
              >
                <option value="comprehension">Compréhension</option>
<option value="methode">Méthode</option>
<option value="calcul">Calcul / Formules</option>
<option value="theoreme">Notions / Cours</option>
<option value="redaction">Rédaction / Expression</option>

              </select>
              <input
                type="text"
                value={newErrorNote}
                onChange={(e) => setNewErrorNote(e.target.value)}
                placeholder={
                  isRtl
                    ? "دوّن خطأ تريد تجنبه في الامتحان القادم..."
                    : "Notez une erreur à ne plus refaire au prochain devoir..."
                }
                className="flex-1 rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3.5 py-2 text-xs text-[#0B192C] focus:border-[#0F766E] focus:outline-none"
              />
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#0B192C] px-4 py-2 text-xs font-semibold text-[#FAF7F0] hover:bg-[#16345B]"
              >
                +
              </button>
            </div>
          </form>

          <div className="mt-4 space-y-2.5">
            {notes.map((n) => (
              <div
                key={n.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#0B192C]/10 bg-[#FAF7F0] p-3.5"
              >
                <div>
                  <span className="rounded bg-[#0B192C]/10 px-2 py-0.5 font-mono text-[10px] uppercase text-[#0B192C]">
                    {n.error_type}
                  </span>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      n.is_resolved ? "line-through text-[#64748B]" : "text-[#0B192C]"
                    }`}
                  >
                    {n.note}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleErrorResolved(n)}
                  className="shrink-0 rounded-lg border border-[#0F766E]/35 px-2.5 py-1 text-[10px] font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white"
                >
                  {n.is_resolved ? "✓" : isRtl ? "تم التصحيح" : "Corrigé"}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-sm lg:col-span-6">
          <h2 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "أسئلة وأجوبة القسم" : "Fil Q&A de la classe"}
          </h2>

          <form onSubmit={postQuestion} className="mt-4 space-y-2.5">
            <select
              value={selectedChapterId}
              onChange={(e) => setSelectedChapterId(e.target.value)}
              className="w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2 text-xs text-[#0B192C]"
            >
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {isRtl ? c.title_ar : c.title_fr}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder={
                  isRtl ? "اطرح سؤالاً للأستاذ حول هذا المحور..." : "Poser une question sur ce chapitre..."
                }
                className="flex-1 rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3.5 py-2 text-xs text-[#0B192C] focus:border-[#0F766E] focus:outline-none"
              />
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B5B55]"
              >
                {isRtl ? "إرسال" : "Envoyer"}
              </button>
            </div>
          </form>

          <div className="mt-4 space-y-3">
            {qaList.map((q) => (
              <div
                key={q.id}
                className="rounded-xl border border-[#0B192C]/10 bg-[#FAF7F0] p-4"
              >
                <p className="text-xs font-semibold text-[#0B192C]">
                  {q.is_pinned && <span className="mr-1.5 text-[#C49A45]">★</span>}
                  {q.question}
                </p>
                {q.answer ? (
                  <p className="mt-2 rounded-lg border border-[#0F766E]/20 bg-white p-3 text-xs leading-relaxed text-[#0F766E]">
                    {q.answer}
                  </p>
                ) : (
                  <p className="mt-2 text-[11px] italic text-[#64748B]">
                    {isRtl ? "في انتظار إجابة الأستاذ..." : "En attente de réponse du professeur..."}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Annonces internes */}
      {announcements.length > 0 && (
        <section className="rounded-3xl border border-[#0B192C]/12 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "إعلانات الثانوية الداخلية" : "Informations internes du lycée"}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {announcements.map((a) => (
              <div key={a.id} className="rounded-2xl bg-[#FAF7F0] p-4">
                <span className="font-mono text-[10px] uppercase text-[#9A742B]">
                  {a.category}
                </span>
                <p className="mt-1 text-sm font-semibold text-[#0B192C]">
                  {isRtl && a.title_ar ? a.title_ar : a.title_fr}
                </p>
                <p className="mt-1.5 text-xs text-[#475569]">
                  {isRtl && a.content_ar ? a.content_ar : a.content_fr}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ============================================================================
   2. ESPACE PARENT
   ============================================================================ */
export function ParentView({
  profile,
  locale,
}: {
  profile: UserProfile;
  locale: "fr" | "ar";
}) {
  const isRtl = locale === "ar";
  const [loading, setLoading] = useState(true);
  const [child, setChild] = useState<{ id: string; full_name: string; class_id: string | null } | null>(null);
  const [chapters, setChapters] = useState<ChapterItem[]>([]);
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [grades, setGrades] = useState<GradeItem[]>([]);
  const [assessments, setAssessments] = useState<Record<string, AssessmentItem>>({});
  const [outings, setOutings] = useState<OutingItem[]>([]);
  const [requests, setRequests] = useState<ParentRequestItem[]>([]);
  const [absences, setAbsences] = useState<AbsenceItem[]>([]);

  // Formulaire sortie internat
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Formulaire RDV professeur
  const [selectedSubjectTeacher, setSelectedSubjectTeacher] = useState("");
  const [reqCategory, setReqCategory] = useState("resultats");
  const [reqMode, setReqMode] = useState<"jitsi" | "in_person">("jitsi");
  const [reqMessage, setReqMessage] = useState("");

  // Formulaire justificatif absence
  const [absDate, setAbsDate] = useState("");
  const [absReason, setAbsReason] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const supabase = createClient();

    async function load() {
      try {
        const { data: links } = await supabase
          .from("parent_students")
          .select("student_id")
          .eq("parent_id", profile.id);

        const firstStudentId = links?.[0]?.student_id;
        if (!firstStudentId) {
          if (active) setLoading(false);
          return;
        }

        const [childRes, chapRes, subjRes, gradeRes, assessRes, outRes, reqRes, absRes] =
          await Promise.all([
            supabase.from("profiles").select("id, full_name, class_id").eq("id", firstStudentId).maybeSingle(),
            supabase.from("chapters").select("*").order("order_index", { ascending: true }),
            supabase.from("subjects").select("*"),
            supabase.from("grades").select("*").eq("student_id", firstStudentId),
            supabase.from("assessments").select("id, title, exam_date, max_score, coefficient, subject_id"),
            supabase.from("internat_outings").select("*").eq("parent_id", profile.id).order("start_time", { ascending: false }),
            supabase.from("parent_requests").select("*").eq("parent_id", profile.id).order("created_at", { ascending: false }),
            supabase.from("absences_justifications").select("*").eq("student_id", firstStudentId).order("absence_date", { ascending: false }),
          ]);

        if (!active) return;
        if (childRes.data) setChild(childRes.data);
        if (chapRes.data) setChapters(chapRes.data);
        if (subjRes.data) {
          setSubjects(subjRes.data);
          const firstWithTeacher = subjRes.data.find((s) => s.teacher_id);
          if (firstWithTeacher?.teacher_id) {
            setSelectedSubjectTeacher(firstWithTeacher.teacher_id);
          }
        }
        if (gradeRes.data) setGrades(gradeRes.data as GradeItem[]);
        if (assessRes.data) {
          const amap: Record<string, AssessmentItem> = {};
          assessRes.data.forEach((a) => {
            amap[a.id] = a;
          });
          setAssessments(amap);
        }
        if (outRes.data) setOutings(outRes.data as OutingItem[]);
        if (reqRes.data) setRequests(reqRes.data as ParentRequestItem[]);
        if (absRes.data) setAbsences(absRes.data as AbsenceItem[]);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [profile.id]);

  async function submitOuting(e: React.FormEvent) {
    e.preventDefault();
    if (!child || !destination.trim() || !startDate || !endDate) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from("internat_outings")
      .insert({
        student_id: child.id,
        parent_id: profile.id,
        start_time: new Date(startDate).toISOString(),
        end_time: new Date(endDate).toISOString(),
        destination: destination.trim(),
      })
      .select("*")
      .single();

    if (!error && data) {
      setOutings((prev) => [data as OutingItem, ...prev]);
      setDestination("");
      setFeedback(isRtl ? "تم إرسال طلب الخروج إلى الإدارة." : "Demande de sortie transmise à la vie scolaire.");
    }
  }

  async function submitMeetingRequest(e: React.FormEvent) {
    e.preventDefault();
    if (!child || !selectedSubjectTeacher || !reqMessage.trim()) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from("parent_requests")
      .insert({
        parent_id: profile.id,
        teacher_id: selectedSubjectTeacher,
        student_id: child.id,
        category: reqCategory,
        meeting_mode: reqMode,
        message: reqMessage.trim(),
      })
      .select("*")
      .single();

    if (!error && data) {
      setRequests((prev) => [data as ParentRequestItem, ...prev]);
      setReqMessage("");
      setFeedback(isRtl ? "تم إرسال طلب الموعد إلى الأستاذ." : "Demande d’entretien transmise à l’enseignant.");
    }
  }

  async function submitAbsence(e: React.FormEvent) {
    e.preventDefault();
    if (!child || !absDate || !absReason.trim()) return;
    const supabase = createClient();
    const { data, error } = await supabase
      .from("absences_justifications")
      .insert({
        student_id: child.id,
        submitted_by: profile.id,
        absence_date: absDate,
        reason: absReason.trim(),
      })
      .select("*")
      .single();

    if (!error && data) {
      setAbsences((prev) => [data as AbsenceItem, ...prev]);
      setAbsReason("");
      setFeedback(isRtl ? "تم تسجيل مبرر الغياب." : "Justificatif d’absence envoyé.");
    }
  }

  if (loading) {
    return (
      <div className="py-16 text-center text-sm text-[#475569]">
        {isRtl ? "جارٍ تحميل فضاء الأولياء..." : "Chargement de l’espace parents..."}
      </div>
    );
  }

  const statusBadge = (st: string) => {
    if (st === "approved" || st === "confirmed") return "bg-[#0F766E]/15 text-[#0F766E]";
    if (st === "rejected" || st === "closed") return "bg-red-100 text-red-700";
    return "bg-[#C49A45]/20 text-[#9A742B]";
  };

  return (
    <div className="space-y-8">
      {/* Bandeau enfant suivi + rappel sanctuaire privé */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#C49A45]/40 bg-[#0B192C] p-6 text-[#FAF7F0] shadow-md">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5EEAD4]">
            {isRtl ? "متابعة التلميذ" : "Suivi scolaire & internat"}
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-[#F3D689]">
            {child?.full_name || "Élève"}
          </h2>
        </div>
        <p className="max-w-md rounded-xl border border-[#5EEAD4]/30 bg-[#0F766E]/20 px-4 py-2.5 text-xs text-[#FAF7F0]/85">
          {isRtl
            ? "حماية للخصوصية التربوية، تظهر العلامات والمحاور هنا، بينما يبقى دفتر أخطاء التلميذ خاصاً به تماماً."
            : "Conformément à la charte du lycée, vous suivez les résultats et les chapitres, tandis que le carnet d’erreurs reste l’espace de travail privé de l’élève."}
        </p>
      </div>

      {feedback && (
        <div className="rounded-2xl border border-[#0F766E]/35 bg-[#0F766E]/10 px-4 py-3 text-xs font-semibold text-[#0F766E]">
          ✓ {feedback}
        </div>
      )}

      {/* Résultats & Résumés clairs des chapitres */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-sm lg:col-span-5">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "نتائج التقييمات" : "Résultats récents"}
          </h3>
          <div className="mt-4 space-y-3">
            {grades.map((g) => {
              const a = assessments[g.assessment_id];
              return (
                <div key={g.id} className="rounded-2xl bg-[#FAF7F0] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#0B192C]">
                      {a?.title || "Évaluation"}
                    </p>
                    <span className="rounded-lg bg-[#0B192C] px-2.5 py-1 font-mono text-sm font-bold text-[#F3D689]">
                      {g.total_score}/{a?.max_score ?? 20}
                    </span>
                  </div>
                  {g.teacher_comment && (
                    <p className="mt-2 text-xs text-[#475569]">{g.teacher_comment}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-[#0F766E]/25 bg-white p-6 shadow-sm lg:col-span-7">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "ما يدرسه التلميذ حالياً (ملخص للأولياء)" : "Ce que votre enfant étudie actuellement"}
          </h3>
          <div className="mt-4 space-y-3">
            {chapters.map((ch) => (
              <div key={ch.id} className="rounded-2xl border border-[#0B192C]/10 bg-[#FAF7F0] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#0B192C]">
                    {isRtl ? ch.title_ar : ch.title_fr}
                  </p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      ch.is_completed
                        ? "bg-[#0F766E]/15 text-[#0F766E]"
                        : "bg-[#C49A45]/20 text-[#9A742B]"
                    }`}
                  >
                    {ch.is_completed
                      ? isRtl
                        ? "مكتمل"
                        : "Terminé"
                      : isRtl
                      ? "قيد الدراسة"
                      : "En cours"}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {isRtl ? ch.parent_summary_ar : ch.parent_summary_fr}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Internat & Rendez-vous professeurs */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-[#B85D3B]/30 bg-white p-6 shadow-sm lg:col-span-6">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "طلبات خروج النظام الداخلي" : "Sorties d’internat"}
          </h3>
          <form onSubmit={submitOuting} className="mt-4 space-y-3">
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder={isRtl ? "الوجهة (مثال: عودة عائلية لنهاية الأسبوع)" : "Destination (ex. Retour en famille week-end)"}
              className="w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3.5 py-2 text-xs"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="datetime-local"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2 text-xs"
              />
              <input
                type="datetime-local"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2 text-xs"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#0B192C] px-4 py-2 text-xs font-semibold text-[#FAF7F0] hover:bg-[#17355E]"
            >
              {isRtl ? "إرسال طلب الخروج" : "Soumettre la demande de sortie"}
            </button>
          </form>

          <div className="mt-4 space-y-2.5">
            {outings.map((o) => (
              <div key={o.id} className="flex items-center justify-between rounded-xl bg-[#FAF7F0] p-3.5 text-xs">
                <div>
                  <p className="font-semibold text-[#0B192C]">{o.destination}</p>
                  <p className="mt-0.5 text-[11px] text-[#64748B]">
                    {new Date(o.start_time).toLocaleDateString("fr-FR")} →{" "}
                    {new Date(o.end_time).toLocaleDateString("fr-FR")}
                  </p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${statusBadge(o.status)}`}>
                  {o.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#1D4E89]/30 bg-white p-6 shadow-sm lg:col-span-6">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "طلب موعد مع أستاذ" : "Demander un entretien professeur"}
          </h3>
          <form onSubmit={submitMeetingRequest} className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={selectedSubjectTeacher}
                onChange={(e) => setSelectedSubjectTeacher(e.target.value)}
                className="rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2 text-xs"
              >
                {subjects
                  .filter((s) => s.teacher_id)
                  .map((s) => (
                    <option key={s.id} value={s.teacher_id!}>
                      {isRtl ? s.name_ar : s.name_fr}
                    </option>
                  ))}
              </select>
              <select
                value={reqCategory}
                onChange={(e) => setReqCategory(e.target.value)}
                className="rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2 text-xs"
              >
                <option value="resultats">Résultats</option>
                <option value="orientation">Orientation</option>
                <option value="rdv">Rendez-vous</option>
                <option value="comportement">Vie en classe</option>
              </select>
            </div>
            <div className="flex gap-3 text-xs">
              <label className="flex items-center gap-1.5">
                <input
                  type="radio"
                  checked={reqMode === "jitsi"}
                  onChange={() => setReqMode("jitsi")}
                />
                <span>Visio sécurisée (Jitsi)</span>
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="radio"
                  checked={reqMode === "in_person"}
                  onChange={() => setReqMode("in_person")}
                />
                <span>Au lycée</span>
              </label>
            </div>
            <textarea
              required
              rows={2}
              value={reqMessage}
              onChange={(e) => setReqMessage(e.target.value)}
              placeholder={isRtl ? "موضوع الطلب..." : "Votre message à l’enseignant..."}
              className="w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3.5 py-2 text-xs"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B5B55]"
            >
              {isRtl ? "إرسال الطلب" : "Envoyer la demande"}
            </button>
          </form>

          <div className="mt-4 space-y-2.5">
            {requests.map((r) => (
              <div key={r.id} className="rounded-xl bg-[#FAF7F0] p-3.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase text-[#1D4E89]">
                    {r.category} · {r.meeting_mode}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${statusBadge(r.status)}`}>
                    {r.status}
                  </span>
                </div>
                <p className="mt-1.5 text-[#0B192C]">{r.message}</p>
                {r.jitsi_room_url && (
                  <a
                    href={r.jitsi_room_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block font-semibold text-[#0F766E] underline"
                  >
                    {isRtl ? "دخول قاعة الفيديو Jitsi →" : "Rejoindre la visio Jitsi →"}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Justificatifs d'absence */}
      <section className="rounded-3xl border border-[#0B192C]/15 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-[#0B192C]">
          {isRtl ? "تبرير الغيابات" : "Justificatifs d’absence"}
        </h3>
        <form onSubmit={submitAbsence} className="mt-4 flex flex-wrap gap-2.5">
          <input
            type="date"
            required
            value={absDate}
            onChange={(e) => setAbsDate(e.target.value)}
            className="rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2 text-xs"
          />
          <input
            type="text"
            required
            value={absReason}
            onChange={(e) => setAbsReason(e.target.value)}
            placeholder={isRtl ? "سبب الغياب..." : "Motif (ex. certificat médical, raison familiale)..."}
            className="flex-1 rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3.5 py-2 text-xs"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#0B192C] px-4 py-2 text-xs font-semibold text-[#FAF7F0]"
          >
            {isRtl ? "إرسال" : "Déclarer"}
          </button>
        </form>
        {absences.length > 0 && (
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {absences.map((ab) => (
              <div key={ab.id} className="flex items-center justify-between rounded-xl bg-[#FAF7F0] p-3 text-xs">
                <div>
                  <p className="font-semibold text-[#0B192C]">{ab.absence_date}</p>
                  <p className="text-[#475569]">{ab.reason}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${statusBadge(ab.status)}`}>
                  {ab.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
