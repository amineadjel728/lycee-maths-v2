"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { UserProfile } from "@/components/portal/student-parent-views";

/* ============================================================================
   3. ESPACE ENSEIGNANT
   ============================================================================ */
export function TeacherView({
  profile,
  locale,
}: {
  profile: UserProfile;
  locale: "fr" | "ar";
}) {
  const isRtl = locale === "ar";
  const [loading, setLoading] = useState(true);
  const [outOfOffice, setOutOfOffice] = useState(profile.out_of_office);
  const [subjects, setSubjects] = useState<Array<{ id: string; name_fr: string; class_id: string }>>([]);
  const [chapters, setChapters] = useState<Array<{ id: string; title_fr: string; title_ar: string; is_completed: boolean }>>([]);
  const [qaList, setQaList] = useState<Array<{ id: string; question: string; answer: string | null; is_pinned: boolean }>>([]);
  const [requests, setRequests] = useState<Array<{ id: string; category: string; message: string; meeting_mode: string | null; jitsi_room_url: string | null; status: string }>>([]);
  const [radar, setRadar] = useState<Array<{ chapter_id: string | null; error_category: string | null; blocked_students_count: number }>>([]);

  // Formulaires prof
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [hwSubjectId, setHwSubjectId] = useState("");
  const [hwTitle, setHwTitle] = useState("");
  const [hwDesc, setHwDesc] = useState("");
  const [hwDue, setHwDue] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const supabase = createClient();

    async function load() {
      try {
        const [subjRes, chapRes, qaRes, reqRes] = await Promise.all([
          supabase.from("subjects").select("id, name_fr, class_id").eq("teacher_id", profile.id),
          supabase.from("chapters").select("id, title_fr, title_ar, is_completed").order("order_index", { ascending: true }),
          supabase.from("qa_threads").select("id, question, answer, is_pinned").order("created_at", { ascending: false }),
          supabase.from("parent_requests").select("id, category, message, meeting_mode, jitsi_room_url, status").eq("teacher_id", profile.id).order("created_at", { ascending: false }),
        ]);

        if (!active) return;
        if (subjRes.data) {
          setSubjects(subjRes.data);
          if (subjRes.data[0]) {
            setHwSubjectId(subjRes.data[0].id);
            const radarRes = await supabase.rpc("get_class_ai_radar", {
              p_class_id: subjRes.data[0].class_id,
            });
            if (active && Array.isArray(radarRes.data)) {
              setRadar(radarRes.data);
            }
          }
        }
        if (chapRes.data) setChapters(chapRes.data);
        if (qaRes.data) setQaList(qaRes.data);
        if (reqRes.data) setRequests(reqRes.data);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [profile.id]);

  async function toggleOutOfOffice() {
    const next = !outOfOffice;
    setOutOfOffice(next);
    const supabase = createClient();
    await supabase.from("profiles").update({ out_of_office: next }).eq("id", profile.id);
  }

  async function toggleChapterDone(chId: string, current: boolean) {
    setChapters((prev) =>
      prev.map((c) => (c.id === chId ? { ...c, is_completed: !current } : c))
    );
    const supabase = createClient();
    await supabase.from("chapters").update({ is_completed: !current }).eq("id", chId);
  }

  async function saveQaReply(qaId: string) {
    const answer = replyDrafts[qaId]?.trim();
    if (!answer) return;
    const supabase = createClient();
    const { error } = await supabase
      .from("qa_threads")
      .update({ answer, answered_by: profile.id, is_pinned: true })
      .eq("id", qaId);

    if (!error) {
      setQaList((prev) =>
        prev.map((q) => (q.id === qaId ? { ...q, answer, is_pinned: true } : q))
      );
      setNotice(isRtl ? "تم نشر الإجابة وتثبيتها للقسم." : "Réponse publiée et épinglée pour toute la classe.");
    }
  }

  async function confirmMeeting(req: { id: string; meeting_mode: string | null }) {
    const jitsiUrl =
      req.meeting_mode === "jitsi"
        ? `https://meet.jit.si/lmc-constantine-${req.id.slice(0, 8)}`
        : null;
    const supabase = createClient();
    const { error } = await supabase
      .from("parent_requests")
      .update({ status: "confirmed", jitsi_room_url: jitsiUrl })
      .eq("id", req.id);

    if (!error) {
      setRequests((prev) =>
        prev.map((r) =>
          r.id === req.id ? { ...r, status: "confirmed", jitsi_room_url: jitsiUrl } : r
        )
      );
      setNotice(
        jitsiUrl
          ? "Entretien confirmé avec lien visio Jitsi généré."
          : "Entretien présentiel confirmé."
      );
    }
  }

  async function publishHomework(e: React.FormEvent) {
    e.preventDefault();
    const subj = subjects.find((s) => s.id === hwSubjectId);
    if (!subj || !hwTitle.trim() || !hwDue) return;
    const supabase = createClient();
    const { error } = await supabase.from("homework").insert({
      subject_id: subj.id,
      class_id: subj.class_id,
      title: hwTitle.trim(),
      description: hwDesc.trim() || null,
      due_date: hwDue,
      created_by: profile.id,
    });
    if (!error) {
      setHwTitle("");
      setHwDesc("");
      setHwDue("");
      setNotice(isRtl ? "تم نشر الواجب بنجاح." : "Nouveau devoir publié dans l’espace élève.");
    }
  }

  if (loading) {
    return (
      <div className="py-16 text-center text-sm text-[#475569]">
        {isRtl ? "جارٍ تحميل فضاء الأستاذ..." : "Chargement de l’espace enseignant..."}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Bandeau prof + bouton déconnexion/horaires */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#C49A45]/40 bg-[#0B192C] p-6 text-[#FAF7F0]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5EEAD4]">
            {isRtl ? "فضاء الأستاذ" : "Tableau de bord pédagogique"}
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-[#F3D689]">{profile.full_name}</h2>
          {profile.office_hours && (
            <p className="mt-1 text-xs text-[#FAF7F0]/75">
              {isRtl ? "ساعات الاستقبال : " : "Permanences : "}
              {profile.office_hours}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={toggleOutOfOffice}
          className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
            outOfOffice
              ? "border-[#FDBA74] bg-[#B85D3B]/30 text-[#FDBA74]"
              : "border-[#5EEAD4]/45 bg-[#0F766E]/25 text-[#5EEAD4]"
          }`}
        >
          {outOfOffice
            ? isRtl
              ? "وضع عدم الإزعاج مفعَّل"
              : "Mode hors horaires : ACTIF"
            : isRtl
            ? "متاح للتواصل"
            : "Disponibilité : Ouverte"}
        </button>
      </div>

      {notice && (
        <div className="rounded-2xl border border-[#0F766E]/35 bg-[#0F766E]/10 px-4 py-3 text-xs font-semibold text-[#0F766E]">
          ✓ {notice}
        </div>
      )}

      {/* Demandes RDV parents + Publication de devoir */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-[#1D4E89]/30 bg-white p-6 shadow-sm lg:col-span-6">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "طلبات مواعيد الأولياء" : "Demandes d’entretien parents"}
          </h3>
          <div className="mt-4 space-y-3">
            {requests.length === 0 ? (
              <p className="text-xs text-[#64748B]">Aucune demande en attente.</p>
            ) : (
              requests.map((r) => (
                <div key={r.id} className="rounded-2xl bg-[#FAF7F0] p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase text-[#1D4E89]">
                      {r.category} · {r.meeting_mode}
                    </span>
                    <span className="rounded-full bg-[#C49A45]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#9A742B]">
                      {r.status}
                    </span>
                  </div>
                  <p className="mt-2 text-[#0B192C]">{r.message}</p>
                  <div className="mt-3 flex items-center gap-3">
                    {r.status === "pending" && (
                      <button
                        type="button"
                        onClick={() => confirmMeeting(r)}
                        className="rounded-lg bg-[#0F766E] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#0B5B55]"
                      >
                        {r.meeting_mode === "jitsi"
                          ? "Confirmer + Créer lien Jitsi"
                          : "Confirmer le RDV"}
                      </button>
                    )}
                    {r.jitsi_room_url && (
                      <a
                        href={r.jitsi_room_url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-[#0F766E] underline"
                      >
                        Ouvrir la salle Jitsi →
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-sm lg:col-span-6">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "نشر واجب منزلي جديد" : "Publier un nouveau devoir"}
          </h3>
          <form onSubmit={publishHomework} className="mt-4 space-y-3">
            <select
              value={hwSubjectId}
              onChange={(e) => setHwSubjectId(e.target.value)}
              className="w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2 text-xs"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name_fr}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              value={hwTitle}
              onChange={(e) => setHwTitle(e.target.value)}
              placeholder="Titre (ex. Série n°5 — Suites numériques)"
              className="w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3.5 py-2 text-xs"
            />
            <textarea
              rows={2}
              value={hwDesc}
              onChange={(e) => setHwDesc(e.target.value)}
              placeholder="Consignes pour la classe..."
              className="w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3.5 py-2 text-xs"
            />
            <div className="flex items-center gap-3">
              <input
                type="date"
                required
                value={hwDue}
                onChange={(e) => setHwDue(e.target.value)}
                className="rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#0B192C] px-4 py-2 text-xs font-semibold text-[#FAF7F0]"
              >
                {isRtl ? "نشر الواجب" : "Publier pour la classe"}
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Q&A Classe + Avancement chapitres + Radar Anonymisé */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-[#0F766E]/25 bg-white p-6 shadow-sm lg:col-span-7">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            {isRtl ? "الرد على أسئلة التلاميذ" : "Répondre au fil Q&A de la classe"}
          </h3>
          <div className="mt-4 space-y-3">
            {qaList.map((q) => (
              <div key={q.id} className="rounded-2xl bg-[#FAF7F0] p-4 text-xs">
                <p className="font-semibold text-[#0B192C]">{q.question}</p>
                {q.answer ? (
                  <p className="mt-2 rounded-lg bg-white p-3 text-[#0F766E]">{q.answer}</p>
                ) : (
                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={replyDrafts[q.id] || ""}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Rédiger la réponse officielle..."
                      className="flex-1 rounded-xl border border-[#0B192C]/15 bg-white px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => saveQaReply(q.id)}
                      className="rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white"
                    >
                      Répondre
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-[#0B192C]/15 bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-[#0B192C]">
              {isRtl ? "حالة المحاور" : "Avancement du programme"}
            </h3>
            <div className="mt-3 space-y-2">
              {chapters.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggleChapterDone(c.id, c.is_completed)}
                  className="flex w-full items-center justify-between rounded-xl bg-[#FAF7F0] px-3.5 py-2.5 text-left text-xs transition-colors hover:bg-[#F0EAD9]"
                >
                  <span className="font-medium text-[#0B192C]">
                    {isRtl ? c.title_ar : c.title_fr}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      c.is_completed
                        ? "bg-[#0F766E]/15 text-[#0F766E]"
                        : "bg-[#C49A45]/20 text-[#9A742B]"
                    }`}
                  >
                    {c.is_completed ? "Terminé" : "En cours"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#C49A45]/35 bg-[#0B192C] p-6 text-[#FAF7F0]">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#5EEAD4]">
              Radar pédagogique anonymisé
            </p>
            <p className="mt-1 text-xs text-[#FAF7F0]/70">
              Statistiques agrégées sans aucun nom d’élève ni accès aux échanges privés.
            </p>
            {radar.length === 0 ? (
              <p className="mt-3 rounded-xl bg-[#132944] p-3 text-xs text-[#E8C87D]">
                Aucun blocage collectif signalé cette semaine.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {radar.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl bg-[#132944] px-3.5 py-2 text-xs"
                  >
                    <span>{item.error_category || "Méthode"}</span>
                    <span className="font-mono font-bold text-[#5EEAD4]">
                      {item.blocked_students_count} élèves
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ============================================================================
   4. ESPACE ADMINISTRATION / DIRECTION
   ============================================================================ */
export function AdminView({
  profile,
  locale,
}: {
  profile: UserProfile;
  locale: "fr" | "ar";
}) {
  const isRtl = locale === "ar";
  const [loading, setLoading] = useState(true);
  const [outings, setOutings] = useState<Array<{ id: string; destination: string; start_time: string; end_time: string; status: string }>>([]);
  const [absences, setAbsences] = useState<Array<{ id: string; absence_date: string; reason: string; status: string }>>([]);
  const [logs, setLogs] = useState<Array<{ id: string; action: string; target_table: string; created_at: string }>>([]);

  // Formulaire annonce avec verrou de consentement parental
  const [titleFr, setTitleFr] = useState("");
  const [contentFr, setContentFr] = useState("");
  const [category, setCategory] = useState<"news" | "spotlight" | "urgent" | "pedagogical">("news");
  const [isPublic, setIsPublic] = useState(true);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [consentVerified, setConsentVerified] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    const supabase = createClient();

    async function load() {
      try {
        const [outRes, absRes, logRes] = await Promise.all([
          supabase.from("internat_outings").select("id, destination, start_time, end_time, status").order("created_at", { ascending: false }),
          supabase.from("absences_justifications").select("id, absence_date, reason, status").order("created_at", { ascending: false }),
          supabase.from("audit_logs").select("id, action, target_table, created_at").order("created_at", { ascending: false }).limit(8),
        ]);

        if (!active) return;
        if (outRes.data) setOutings(outRes.data);
        if (absRes.data) setAbsences(absRes.data);
        if (logRes.data) setLogs(logRes.data);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  async function logAudit(action: string, targetTable: string, targetId: string) {
    const supabase = createClient();
    const { data } = await supabase
      .from("audit_logs")
      .insert({
        actor_id: profile.id,
        action,
        target_table: targetTable,
        target_id: targetId,
      })
      .select("id, action, target_table, created_at")
      .single();
    if (data) setLogs((prev) => [data, ...prev].slice(0, 8));
  }

  async function reviewOuting(id: string, status: "approved" | "rejected") {
    const supabase = createClient();
    const { error } = await supabase
      .from("internat_outings")
      .update({ status, reviewed_by: profile.id })
      .eq("id", id);

    if (!error) {
      setOutings((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
      await logAudit(`outing_${status}`, "internat_outings", id);
    }
  }

  async function reviewAbsence(id: string, status: "approved" | "rejected") {
    const supabase = createClient();
    const { error } = await supabase
      .from("absences_justifications")
      .update({ status, reviewed_by: profile.id })
      .eq("id", id);

    if (!error) {
      setAbsences((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
      await logAudit(`absence_${status}`, "absences_justifications", id);
    }
  }

  async function publishAnnouncement(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    if (isPublic && hasPhoto && !consentVerified) {
      setMsg({
        type: "err",
        text: "Verrou de protection mineurs activé : impossible de publier une photo d’élève sur l’espace public sans consentement parental vérifié.",
      });
      return;
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("announcements_incidents")
      .insert({
        title_fr: titleFr.trim(),
        content_fr: contentFr.trim(),
        category,
        is_public: isPublic,
        has_student_photo: hasPhoto,
        parental_consent_verified: consentVerified,
        created_by: profile.id,
      })
      .select("id")
      .single();

    if (error) {
      setMsg({ type: "err", text: error.message });
      return;
    }

    setTitleFr("");
    setContentFr("");
    setHasPhoto(false);
    setConsentVerified(false);
    setMsg({
      type: "ok",
      text: isPublic
        ? "Annonce publiée en direct sur la page d’accueil du lycée."
        : "Annonce interne publiée pour les membres connectés.",
    });
    if (data?.id) await logAudit("publish_announcement", "announcements_incidents", data.id);
  }

  if (loading) {
    return (
      <div className="py-16 text-center text-sm text-[#475569]">
        {isRtl ? "جارٍ تحميل فضاء الإدارة..." : "Chargement du poste de direction..."}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Bandeau Direction */}
      <div className="rounded-3xl border border-[#C49A45]/45 bg-gradient-to-r from-[#0B192C] via-[#132C4A] to-[#0F4C4A] p-6 text-[#FAF7F0] shadow-md">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5EEAD4]">
          Administration & Vie Scolaire · Audit Actif
        </p>
        <h2 className="mt-1 text-2xl font-semibold text-[#F3D689]">{profile.full_name}</h2>
        <p className="mt-1 text-xs text-[#FAF7F0]/80">
          Chaque validation de sortie d’internat, justificatif ou publication officielle est tracée automatiquement dans le journal d’audit.
        </p>
      </div>

      {/* Validations Internat & Absences */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-sm lg:col-span-6">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            Demandes de sortie d’internat ({outings.length})
          </h3>
          <div className="mt-4 space-y-3">
            {outings.map((o) => (
              <div key={o.id} className="rounded-2xl bg-[#FAF7F0] p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-[#0B192C]">{o.destination}</p>
                  <span className="rounded-full bg-[#0B192C]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase">
                    {o.status}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#64748B]">
                  {new Date(o.start_time).toLocaleDateString("fr-FR")} →{" "}
                  {new Date(o.end_time).toLocaleDateString("fr-FR")}
                </p>
                {o.status === "pending" && (
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => reviewOuting(o.id, "approved")}
                      className="rounded-lg bg-[#0F766E] px-3 py-1.5 text-[11px] font-semibold text-white"
                    >
                      Valider la sortie
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewOuting(o.id, "rejected")}
                      className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-red-700"
                    >
                      Refuser
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#1D4E89]/30 bg-white p-6 shadow-sm lg:col-span-6">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            Justificatifs d’absence ({absences.length})
          </h3>
          <div className="mt-4 space-y-3">
            {absences.length === 0 ? (
              <p className="text-xs text-[#64748B]">Aucun justificatif reçu pour le moment.</p>
            ) : (
              absences.map((a) => (
                <div key={a.id} className="rounded-2xl bg-[#FAF7F0] p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-[#0B192C]">{a.absence_date}</p>
                    <span className="rounded-full bg-[#0B192C]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase">
                      {a.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[#475569]">{a.reason}</p>
                  {a.status === "pending" && (
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => reviewAbsence(a.id, "approved")}
                        className="rounded-lg bg-[#0F766E] px-3 py-1.5 text-[11px] font-semibold text-white"
                      >
                        Accepter
                      </button>
                      <button
                        type="button"
                        onClick={() => reviewAbsence(a.id, "rejected")}
                        className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-red-700"
                      >
                        Refuser
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Publication sécurisée + Journal d'audit */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-[#0F766E]/30 bg-white p-6 shadow-sm lg:col-span-7">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            Publier une actualité (avec verrou protection mineurs)
          </h3>
          <form onSubmit={publishAnnouncement} className="mt-4 space-y-3 text-xs">
            <input
              type="text"
              required
              value={titleFr}
              onChange={(e) => setTitleFr(e.target.value)}
              placeholder="Titre officiel de l’annonce"
              className="w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3.5 py-2.5"
            />
            <textarea
              required
              rows={3}
              value={contentFr}
              onChange={(e) => setContentFr(e.target.value)}
              placeholder="Contenu de l’annonce..."
              className="w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3.5 py-2.5"
            />
            <div className="flex flex-wrap items-center gap-4">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as typeof category)}
                className="rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-3 py-2"
              >
                <option value="news">Actualité</option>
                <option value="spotlight">Distinction / Palmarès</option>
                <option value="pedagogical">Pédagogique</option>
                <option value="urgent">Urgent</option>
              </select>

              <label className="flex items-center gap-1.5 font-medium">
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                />
                <span>Visible sur le site public</span>
              </label>

              <label className="flex items-center gap-1.5 font-medium text-[#B85D3B]">
                <input
                  type="checkbox"
                  checked={hasPhoto}
                  onChange={(e) => setHasPhoto(e.target.checked)}
                />
                <span>Contient une photo d’élève</span>
              </label>
            </div>

            {hasPhoto && (
              <label className="flex items-center gap-2 rounded-xl border border-[#B85D3B]/40 bg-[#B85D3B]/8 p-3 font-semibold text-[#B85D3B]">
                <input
                  type="checkbox"
                  checked={consentVerified}
                  onChange={(e) => setConsentVerified(e.target.checked)}
                />
                <span>
                  Je certifie disposer de l’autorisation écrite des parents pour cette photo.
                </span>
              </label>
            )}

            {msg && (
              <div
                className={`rounded-xl px-3.5 py-2.5 font-semibold ${
                  msg.type === "ok"
                    ? "bg-[#0F766E]/12 text-[#0F766E]"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {msg.text}
              </div>
            )}

            <button
              type="submit"
              className="rounded-xl bg-[#0B192C] px-5 py-2.5 font-semibold text-[#FAF7F0] hover:bg-[#16345B]"
            >
              Publier l’annonce
            </button>
          </form>
        </section>

        <section className="rounded-3xl border border-[#0B192C]/20 bg-[#0B192C] p-6 text-[#FAF7F0] lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3D689]">
            Journal d’audit (Traçabilité)
          </p>
          <div className="mt-4 space-y-2.5">
            {logs.length === 0 ? (
              <p className="text-xs text-[#FAF7F0]/60">
                Effectuez une validation ci-dessus pour voir la trace s’inscrire ici.
              </p>
            ) : (
              logs.map((l) => (
                <div
                  key={l.id}
                  className="flex items-center justify-between rounded-xl bg-[#132944] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-mono font-semibold text-[#5EEAD4]">{l.action}</p>
                    <p className="text-[10px] text-[#FAF7F0]/60">{l.target_table}</p>
                  </div>
                  <span className="font-mono text-[10px] text-[#FAF7F0]/55">
                    {new Date(l.created_at).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
