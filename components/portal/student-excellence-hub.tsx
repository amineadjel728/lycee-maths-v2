"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CURRICULUM_3AS_MATH,
  type CurriculumSubject,
  type CurriculumUnit,
  type MasteryLevel,
} from "@/lib/curriculum-3as-math";
import type { Locale } from "@/lib/site-config";

type WorkspaceTab = "cockpit" | "program" | "focus" | "exam";

type FocusPreset = {
  id: string;
  minutes: number;
  labelAr: string;
  labelFr: string;
  labelEn: string;
};

const FOCUS_PRESETS: FocusPreset[] = [
  { id: "p25", minutes: 25, labelAr: "بومودورو 25 د", labelFr: "Pomodoro 25 min", labelEn: "Pomodoro 25m" },
  { id: "p50", minutes: 50, labelAr: "تركيز عميق 50 د", labelFr: "Deep Work 50 min", labelEn: "Deep Work 50m" },
  { id: "p15", minutes: 15, labelAr: "مراجعة سريعة 15 د", labelFr: "Sprint 15 min", labelEn: "Quick Sprint 15m" },
  { id: "bac", minutes: 270, labelAr: "محاكاة بكالوريا 4سا30", labelFr: "Épreuve Bac 4h30", labelEn: "Bac Mock 4h30" },
];

const DEFAULT_GRADES: Record<string, number> = {
  maths: 16.5,
  physique: 16,
  arabe: 14,
  snv: 15.5,
  francais: 14.5,
  anglais: 15.5,
  histgeo: 14,
  philo: 13.5,
  islamique: 17,
  eps: 17,
};

const UI = {
  ar: {
    eyebrow: "فضاء التميّز · 3 ثانوي شعبة الرياضيات (المنهاج الرسمي لوزارة التربية)",
    welcome: "لوحة قيادة البكالوريا والتفوق العلمي",
    subtitle:
      "نظّم مراجعتك عبر جميع المواد التسع الرسمية (29 معاملاً)، تتبّع إتقان كل وحدة وأطلق الاستوديو الذكي بضغطة زر.",
    tabs: {
      cockpit: "لوحة البكالوريا (29 معامل)",
      program: "المنهاج الرسمي والوحدات",
      focus: "قاعة التركيز وخطة الأسبوع",
      exam: "دليل ومنهجية البكالوريا",
    },
    targetLabel: "هدفي في البكالوريا",
    projectedLabel: "المعدل المتوقع حالياً",
    masteryLabel: "تقدم المنهاج الموزون",
    totalCoeffLabel: "مجموع المعاملات",
    epsDispense: "إعفاء طبي من التربية البدنية (28 معاملاً)",
    epsName: "التربية البدنية والرياضية (معامل 1)",
    specialtyShare: "الرياضيات + الفيزياء = 45% من البكالوريا",
    impactHint: "زيادة +2 في الرياضيات ترفع معدلك العام بـ",
    nextPriorityTag: "الأولوية الذكية المقترحة الآن",
    nextPriorityDesc: "أعلى وحدة معاملاً لم تصل بعد إلى مستوى البكالوريا:",
    launchSheet: "ملخص MEN",
    launchQuiz: "اختبار Bac",
    launchMethod: "منهجية",
    launchCoach: "مدرب سقراطي",
    simulatorTitle: "محاكي التقدير والأثر على معدل البكالوريا",
    simulatorNote: "حرّك المؤشرات لمعرفة أثر كل مادة على معدلك النهائي وميزتك.",
    masteryLevels: ["لم يبدأ", "قيد المراجعة", "متقن", "مستوى البكالوريا"],
    mathSpecificBadge: "خاص بشعبة الرياضيات",
    unitsCount: "وحدة رسمية",
    clickToCycle: "انقر لتغيير مستوى الإتقان",
    focusTitle: "مؤقت التركيز العميق (Pomodoro / محاكاة امتحان)",
    focusSubjectLabel: "الوحدة التي تراجعها في هذه الجلسة",
    startBtn: "ابدأ الجلسة",
    pauseBtn: "إيقاف مؤقت",
    resetBtn: "إعادة ضبط",
    completedSessions: "جلسات مكتملة",
    weeklyPlanTitle: "خطة المراجعة الذكية المقترحة لهذا الأسبوع",
    weeklyPlanSub: "مرتّبة تلقائياً حسب المعامل والوحدات التي تحتاج لتعزيز أكبر.",
    examGuideTitle: "بطاقة الامتحان الرسمي — 3 ثانوي رياضيات",
    generateMockBtn: "توليد موضوع مقترح بالذكاء الاصطناعي",
    coeffShort: "معامل",
    mentionExcellent: "ممتاز",
    mentionVeryGood: "جيد جداً",
    mentionGood: "جيد",
    mentionFairlyGood: "قريب من الجيد",
    mentionPass: "مقبول",
    mentionBelow: "دون المعدل",
  },
  fr: {
    eyebrow: "Espace Excellence · 3AS Filière Mathématiques (Programme Officiel MEN)",
    welcome: "Cockpit Baccalauréat & Maîtrise Scientifique",
    subtitle:
      "Pilotez vos révisions sur les 9 matières officielles (29 coefficients), suivez votre maîtrise chapitre par chapitre et lancez le Studio IA en 1 clic.",
    tabs: {
      cockpit: "Cockpit Bac (29 coeff.)",
      program: "Programme Officiel MEN",
      focus: "Salle Focus & Planning",
      exam: "Guide & Barème Bac",
    },
    targetLabel: "Objectif Bac visé",
    projectedLabel: "Moyenne Bac projetée",
    masteryLabel: "Maîtrise pondérée MEN",
    totalCoeffLabel: "Total coefficients",
    epsDispense: "Dispense médicale EPS (total sur 28)",
    epsName: "Éducation Physique et Sportive (Coeff. 1)",
    specialtyShare: "Maths + Physique = 45 % de la note du Bac",
    impactHint: "+2 pts en Maths rapportent automatiquement",
    nextPriorityTag: "Priorité stratégique recommandée",
    nextPriorityDesc: "Chapitre à fort coefficient à consolider en priorité :",
    launchSheet: "Fiche MEN",
    launchQuiz: "Quiz Bac",
    launchMethod: "Méthode",
    launchCoach: "Coach",
    simulatorTitle: "Simulateur d’impact par matière (29 coeff.)",
    simulatorNote: "Ajustez vos notes estimées pour visualiser instantanément votre mention et vos meilleurs leviers de points.",
    masteryLevels: ["À découvrir", "En cours", "Maîtrisé", "Niveau Bac"],
    mathSpecificBadge: "Spécifique Maths",
    unitsCount: "unités officielles",
    clickToCycle: "Cliquez pour mettre à jour votre niveau",
    focusTitle: "Chronomètre Focus & Simulation d’épreuve",
    focusSubjectLabel: "Chapitre travaillé pendant cette session",
    startBtn: "Démarrer",
    pauseBtn: "Pause",
    resetBtn: "Réinitialiser",
    completedSessions: "sessions validées",
    weeklyPlanTitle: "Plan de révision intelligent de la semaine",
    weeklyPlanSub: "Priorisé automatiquement selon les coefficients MEN et les chapitres non maîtrisés.",
    examGuideTitle: "Barème officiel & conseils méthodologiques — 3AS Maths",
    generateMockBtn: "Générer un sujet type Bac avec l’IA",
    coeffShort: "Coeff.",
    mentionExcellent: "Mention Excellent",
    mentionVeryGood: "Mention Très Bien",
    mentionGood: "Mention Bien",
    mentionFairlyGood: "Mention Assez Bien",
    mentionPass: "Mention Passable",
    mentionBelow: "En consolidation",
  },
  en: {
    eyebrow: "Excellence Hub · 3AS Mathematics Track (Official MEN Curriculum)",
    welcome: "Baccalaureate Cockpit & Mastery Tracker",
    subtitle:
      "Manage all 9 official Bac subjects (29 coefficients), track mastery unit by unit, and launch the AI Studio directly on any chapter.",
    tabs: {
      cockpit: "Bac Cockpit (29 coeff.)",
      program: "Official MEN Syllabus",
      focus: "Focus Room & Planner",
      exam: "Bac Exam Guide",
    },
    targetLabel: "Target Bac Average",
    projectedLabel: "Projected Bac Average",
    masteryLabel: "Weighted Syllabus Mastery",
    totalCoeffLabel: "Total Coefficients",
    epsDispense: "PE medical exemption (total over 28)",
    epsName: "Physical Education (Coeff. 1)",
    specialtyShare: "Math + Physics = 45% of your Bac score",
    impactHint: "+2 pts in Math boosts your Bac average by",
    nextPriorityTag: "Smart Next Priority",
    nextPriorityDesc: "Highest-weight chapter still needing consolidation:",
    launchSheet: "MEN Sheet",
    launchQuiz: "Bac Quiz",
    launchMethod: "Method",
    launchCoach: "Coach",
    simulatorTitle: "Score Impact Simulator (29 Coeff.)",
    simulatorNote: "Move the sliders to test your projected honors tier and see where points matter most.",
    masteryLevels: ["Not started", "In progress", "Mastered", "Bac Ready"],
    mathSpecificBadge: "Math-Track Specific",
    unitsCount: "official units",
    clickToCycle: "Click to cycle mastery status",
    focusTitle: "Deep Focus & Exam Mock Timer",
    focusSubjectLabel: "Chapter targeted in this session",
    startBtn: "Start",
    pauseBtn: "Pause",
    resetBtn: "Reset",
    completedSessions: "sessions completed",
    weeklyPlanTitle: "Smart Weekly Revision Plan",
    weeklyPlanSub: "Automatically prioritized by official coefficients and unfinished chapters.",
    examGuideTitle: "Official Exam Structure & Strategy — 3AS Math",
    generateMockBtn: "Generate a Bac Mock Exam with AI",
    coeffShort: "Coeff.",
    mentionExcellent: "Excellent Honors",
    mentionVeryGood: "Very Good Honors",
    mentionGood: "Good Honors",
    mentionFairlyGood: "Fairly Good",
    mentionPass: "Pass",
    mentionBelow: "Needs Consolidation",
  },
} as const;

const MASTERY_STYLES: Record<MasteryLevel, string> = {
  0: "border-[#0B192C]/15 bg-[#FAF7F0] text-[#64748B]",
  1: "border-[#C49A45]/50 bg-[#C49A45]/15 text-[#8A6216]",
  2: "border-[#0F766E]/45 bg-[#0F766E]/12 text-[#0F766E]",
  3: "border-[#14B8A6] bg-[#0B192C] text-[#5EEAD4]",
};

function playSoftBell() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 660;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.7);
  } catch {
    // Ignore audio restriction
  }
}

export default function StudentExcellenceHub({
  profileId = "default",
  studentName,
  locale: parentLocale,
}: {
  profileId?: string;
  studentName?: string | null;
  locale?: Locale;
}) {
  const [locale, setLocale] = useState<Locale>(parentLocale ?? "ar");
  const [tab, setTab] = useState<WorkspaceTab>("cockpit");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("maths");

  // État persisté localement par élève
  const storageKey = `lmsh_3as_math_v1_${profileId}`;
  const [mastery, setMastery] = useState<Record<string, MasteryLevel>>({});
  const [grades, setGrades] = useState<Record<string, number>>(DEFAULT_GRADES);
  const [targetAvg, setTargetAvg] = useState<number>(17.5);
  const [epsExempt, setEpsExempt] = useState<boolean>(false);
  const [focusSessionsDone, setFocusSessionsDone] = useState<number>(0);
  const [hydrated, setHydrated] = useState<boolean>(false);

  // Minuteur Focus
  const [presetId, setPresetId] = useState<string>("p25");
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [focusUnitKey, setFocusUnitKey] = useState<string>("mth-6");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (parentLocale) setLocale(parentLocale);
  }, [parentLocale]);

  // Chargement depuis localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          mastery?: Record<string, MasteryLevel>;
          grades?: Record<string, number>;
          targetAvg?: number;
          epsExempt?: boolean;
          focusSessionsDone?: number;
        };
        if (parsed.mastery) setMastery(parsed.mastery);
        if (parsed.grades) setGrades({ ...DEFAULT_GRADES, ...parsed.grades });
        if (typeof parsed.targetAvg === "number") setTargetAvg(parsed.targetAvg);
        if (typeof parsed.epsExempt === "boolean") setEpsExempt(parsed.epsExempt);
        if (typeof parsed.focusSessionsDone === "number") {
          setFocusSessionsDone(parsed.focusSessionsDone);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [storageKey]);

  // Sauvegarde automatique
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({
          mastery,
          grades,
          targetAvg,
          epsExempt,
          focusSessionsDone,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [storageKey, mastery, grades, targetAvg, epsExempt, focusSessionsDone, hydrated]);

  // Gestion du chronomètre
  useEffect(() => {
    if (!timerRunning) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setFocusSessionsDone((c) => c + 1);
          playSoftBell();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning]);

  const isRtl = locale === "ar";
  const t = UI[locale];

  const getSubjectName = (s: CurriculumSubject) =>
    locale === "ar" ? s.nameAr : locale === "en" ? s.nameEn : s.nameFr;
  const getSubjectGroup = (s: CurriculumSubject) =>
    locale === "ar" ? s.groupAr : locale === "en" ? s.groupEn : s.groupFr;
  const getUnitTitle = (u: CurriculumUnit) =>
    locale === "ar" ? u.titleAr : locale === "en" ? u.titleEn : u.titleFr;
  const getUnitSummary = (u: CurriculumUnit) =>
    locale === "ar" ? u.summaryAr : locale === "en" ? u.summaryEn : u.summaryFr;

  const bacSubjects = useMemo(
    () => CURRICULUM_3AS_MATH.filter((s) => s.isBacCore),
    []
  );

  const selectedSubject =
    CURRICULUM_3AS_MATH.find((s) => s.id === selectedSubjectId) ??
    CURRICULUM_3AS_MATH[0];

  // Calcul officiel de la moyenne Bac (29 coeff. ou 28 si dispense EPS)
  const totalCoeff = epsExempt ? 28 : 29;
  const projectedAvg = useMemo(() => {
    let weightedSum = 0;
    for (const s of bacSubjects) {
      const g = grades[s.id] ?? 14;
      weightedSum += g * s.coeff;
    }
    if (!epsExempt) {
      weightedSum += (grades.eps ?? 17) * 1;
    }
    return weightedSum / totalCoeff;
  }, [bacSubjects, grades, epsExempt, totalCoeff]);

  const mathBoostDelta = (2 * 7) / totalCoeff;

  const mentionLabel =
    projectedAvg >= 18
      ? t.mentionExcellent
      : projectedAvg >= 16
      ? t.mentionVeryGood
      : projectedAvg >= 14
      ? t.mentionGood
      : projectedAvg >= 12
      ? t.mentionFairlyGood
      : projectedAvg >= 10
      ? t.mentionPass
      : t.mentionBelow;

  // Maîtrise pondérée par coefficient MEN (0 -> 100 %)
  const weightedMasteryPct = useMemo(() => {
    let totalWeight = 0;
    let earnedWeight = 0;
    for (const subj of bacSubjects) {
      const maxPts = subj.units.length * 3;
      const curPts = subj.units.reduce(
        (sum, u) => sum + (mastery[u.id] ?? 0),
        0
      );
      totalWeight += subj.coeff;
      earnedWeight += (curPts / Math.max(1, maxPts)) * subj.coeff;
    }
    return Math.round((earnedWeight / Math.max(1, totalWeight)) * 100);
  }, [bacSubjects, mastery]);

  // Liste plate de tous les chapitres pour recommandations & planificateur
  const allUnitsFlat = useMemo(() => {
    return bacSubjects.flatMap((subject) =>
      subject.units.map((unit) => ({
        subject,
        unit,
        level: mastery[unit.id] ?? 0,
        priorityScore: subject.coeff * (3 - (mastery[unit.id] ?? 0)),
      }))
    );
  }, [bacSubjects, mastery]);

  const recommendedNext = useMemo(() => {
    const sorted = [...allUnitsFlat].sort(
      (a, b) => b.priorityScore - a.priorityScore
    );
    return sorted[0] ?? null;
  }, [allUnitsFlat]);

  // Plan de révision hebdomadaire équilibré (Sciences + Humanités/Langues)
  const weeklyPlan = useMemo(() => {
    const days =
      locale === "ar"
        ? ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "السبت"]
        : locale === "en"
        ? ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Saturday"]
        : ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Samedi"];

    const unmastered = [...allUnitsFlat]
      .filter((item) => item.level < 3)
      .sort((a, b) => b.priorityScore - a.priorityScore);

    const pool = unmastered.length > 0 ? unmastered : allUnitsFlat;
    return days.map((day, idx) => ({
      day,
      item: pool[idx % pool.length],
    }));
  }, [allUnitsFlat, locale]);

  function cycleMastery(unitId: string) {
    setMastery((prev) => {
      const cur = prev[unitId] ?? 0;
      const next = ((cur + 1) % 4) as MasteryLevel;
      return { ...prev, [unitId]: next };
    });
  }

  function getSubjectMasteryPct(subject: CurriculumSubject) {
    const maxPts = subject.units.length * 3;
    const curPts = subject.units.reduce(
      (sum, u) => sum + (mastery[u.id] ?? 0),
      0
    );
    return Math.round((curPts / Math.max(1, maxPts)) * 100);
  }

  function launchUnitAi(
    subject: CurriculumSubject,
    unit: CurriculumUnit,
    mode: "sheet" | "quiz" | "method" | "socratic"
  ) {
    const subjLabel = getSubjectName(subject);
    const unitLabel = getUnitTitle(unit);

    const promptMap = {
      ar: {
        sheet: `أنشئ لي ملخص مراجعة شامل ومطابق للمنهاج الجزائري (3 ثانوي رياضيات) لوحدة «${unitLabel}» في مادة ${subjLabel}.`,
        quiz: `اطرح عليّ 3 أسئلة بكالوريا متدرجة الصعوبة حول وحدة «${unitLabel}» في مادة ${subjLabel} (3 ثانوي رياضيات) دون كشف الحل الآن.`,
        method: `ما هي المنهجية النموذجية والأخطاء الشائعة التي يجب تفاديها في بكالوريا 3 ثانوي رياضيات لوحدة «${unitLabel}» (${subjLabel})؟`,
        socratic: `أريد التدرب خطوة بخطوة على وحدة «${unitLabel}» في ${subjLabel}. ابدأ بطرح سؤال تشخيصي أول لاختبار فهمي.`,
      },
      fr: {
        sheet: `Crée une fiche de révision complète conforme au programme officiel algérien (3AS Maths) pour le chapitre « ${unitLabel} » en ${subjLabel}.`,
        quiz: `Propose un mini-quiz de 3 questions progressives type Bac algérien (3AS Maths) sur « ${unitLabel} » en ${subjLabel}, sans donner les réponses tout de suite.`,
        method: `Donne la méthodologie d’examen Bac 3AS Maths et les pièges classiques à éviter sur « ${unitLabel} » (${subjLabel}).`,
        socratic: `Je veux travailler étape par étape « ${unitLabel} » en ${subjLabel}. Pose-moi une première question guidée pour vérifier mes bases.`,
      },
      en: {
        sheet: `Create a complete, structured study sheet aligned with the Algerian 3AS Math curriculum for "${unitLabel}" in ${subjLabel}.`,
        quiz: `Give me a 3-question progressive Bac-level quiz (3AS Math) on "${unitLabel}" in ${subjLabel}, without revealing answers yet.`,
        method: `Give me the best Bac exam methodology and common mistakes to avoid for "${unitLabel}" (${subjLabel}).`,
        socratic: `Guide me step-by-step through "${unitLabel}" in ${subjLabel}. Start with one diagnostic question to test my understanding.`,
      },
    };

    window.dispatchEvent(
      new CustomEvent("open-ai-studio", {
        detail: {
          mode,
          subjectId: subject.id,
          prompt: promptMap[locale][mode],
          autoSend: true,
        },
      })
    );
  }

  function launchBacMock(subject: CurriculumSubject) {
    const subjLabel = getSubjectName(subject);
    const prompt =
      locale === "ar"
        ? `اقترح عليّ موضوعاً مصغّراً مطابقاً لهيكلة بكالوريا 3 ثانوي رياضيات في مادة ${subjLabel} مع توزيع النقاط، دون كشف الحل الآن.`
        : locale === "en"
        ? `Design a concise mock Bac exam matching the Algerian 3AS Math format for ${subjLabel} with point allocation, without showing answers yet.`
        : `Propose un sujet condensé conforme au format officiel du Bac 3AS Maths en ${subjLabel} avec barème indicatif, sans donner le corrigé tout de suite.`;

    window.dispatchEvent(
      new CustomEvent("open-ai-studio", {
        detail: {
          mode: "quiz",
          subjectId: subject.id,
          prompt,
          autoSend: true,
        },
      })
    );
  }

  function selectFocusPreset(preset: FocusPreset) {
    setPresetId(preset.id);
    setTimerRunning(false);
    setSecondsLeft(preset.minutes * 60);
  }

  const activePreset =
    FOCUS_PRESETS.find((p) => p.id === presetId) ?? FOCUS_PRESETS[0];
  const totalPresetSeconds = activePreset.minutes * 60;
  const timerPct = Math.round(
    ((totalPresetSeconds - secondsLeft) / Math.max(1, totalPresetSeconds)) * 100
  );
  const minsStr = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secsStr = String(secondsLeft % 60).padStart(2, "0");

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="space-y-6"
    >
      {/* BANDEAU PRESTIGE DU COCKPIT ÉLÈVE */}
      <div className="relative overflow-hidden rounded-3xl border border-[#C49A45]/45 bg-gradient-to-br from-[#081526] via-[#0D213B] to-[#0C353C] p-6 text-[#FAF7F0] shadow-[0_22px_55px_-16px_rgba(8,20,36,0.55)] sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5EEAD4]">
              {t.eyebrow}
            </p>
            <h2
              className={`mt-1.5 text-2xl font-semibold text-[#F3D689] sm:text-3xl ${
                isRtl ? "leading-[1.45]" : "leading-tight"
              }`}
            >
              {t.welcome}
              {studentName ? ` — ${studentName}` : ""}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#FAF7F0]/80 sm:text-sm">
              {t.subtitle}
            </p>
          </div>

          {/* Sélecteur trilingue AR | FR | EN intégré */}
          <div
            dir="ltr"
            className="flex shrink-0 overflow-hidden rounded-xl border border-[#14B8A6]/45 bg-[#071220]"
          >
            {(
              [
                { id: "ar", label: "العربية" },
                { id: "fr", label: "FR" },
                { id: "en", label: "EN" },
              ] as const
            ).map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => setLocale(lang.id)}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                  locale === lang.id
                    ? "bg-[#0F766E] text-white"
                    : "text-[#5EEAD4]/80 hover:bg-[#132B47] hover:text-white"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Indicateurs clés du Cockpit */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#C49A45]/30 bg-[#071322]/85 p-4">
            <p className="text-[11px] text-[#FAF7F0]/65">{t.projectedLabel}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#F3D689]">
              {projectedAvg.toFixed(2)}
              <span className="text-xs font-normal text-[#FAF7F0]/60">/20</span>
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[#5EEAD4]">
              {mentionLabel}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C49A45]/30 bg-[#071322]/85 p-4">
            <p className="text-[11px] text-[#FAF7F0]/65">{t.targetLabel}</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-mono text-2xl font-bold text-[#FAF7F0]">
                {targetAvg.toFixed(1)}
              </span>
              <div className="flex flex-col gap-0.5">
                <button
                  type="button"
                  onClick={() => setTargetAvg((v) => Math.min(20, +(v + 0.5).toFixed(1)))}
                  className="rounded bg-[#132B47] px-1.5 text-[10px] text-[#F3D689] hover:bg-[#1E4068]"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setTargetAvg((v) => Math.max(10, +(v - 0.5).toFixed(1)))}
                  className="rounded bg-[#132B47] px-1.5 text-[10px] text-[#F3D689] hover:bg-[#1E4068]"
                >
                  −
                </button>
              </div>
            </div>
            <p className="mt-1 font-mono text-[10px] text-[#E8C87D]">
              {projectedAvg >= targetAvg
                ? "✓ Objectif atteint"
                : `${(targetAvg - projectedAvg).toFixed(2)} pts restants`}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C49A45]/30 bg-[#071322]/85 p-4">
            <p className="text-[11px] text-[#FAF7F0]/65">{t.masteryLabel}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#5EEAD4]">
              {weightedMasteryPct}%
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#152B46]">
              <div
                style={{ width: `${weightedMasteryPct}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#14B8A6] to-[#F3D689] transition-all duration-500"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#C49A45]/30 bg-[#071322]/85 p-4">
            <p className="text-[11px] text-[#FAF7F0]/65">{t.totalCoeffLabel}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#93C5FD]">
              {totalCoeff}
            </p>
            <p className="mt-1 text-[10px] text-[#FAF7F0]/75">
              {t.specialtyShare}
            </p>
          </div>
        </div>

        {/* Navigation interne des 4 onglets du Workspace Élève */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-[#C49A45]/25 pt-4">
          {(
            [
              { id: "cockpit", label: t.tabs.cockpit },
              { id: "program", label: t.tabs.program },
              { id: "focus", label: t.tabs.focus },
              { id: "exam", label: t.tabs.exam },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                tab === item.id
                  ? "bg-[#C49A45] text-[#0B192C] shadow-md"
                  : "border border-[#C49A45]/30 bg-[#071322]/75 text-[#FAF7F0]/85 hover:border-[#5EEAD4] hover:text-[#5EEAD4]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ==================== ONGLET 1 : COCKPIT BAC 29 COEFFICIENTS ==================== */}
      {tab === "cockpit" && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Colonne gauche : Simulateur d'impact 29 coefficients */}
          <div className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-[0_12px_30px_-10px_rgba(11,25,44,0.12)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B192C]/10 pb-4">
              <div>
                <h3 className="text-lg font-semibold text-[#0B192C]">
                  {t.simulatorTitle}
                </h3>
                <p className="mt-0.5 text-xs text-[#64748B]">{t.simulatorNote}</p>
              </div>
              <span className="rounded-full bg-[#0F766E]/12 px-3 py-1 font-mono text-[11px] font-semibold text-[#0F766E]">
                {t.impactHint} +{mathBoostDelta.toFixed(2)}
              </span>
            </div>

            <div className="mt-5 space-y-3.5">
              {bacSubjects.map((subj) => {
                const val = grades[subj.id] ?? 14;
                return (
                  <div
                    key={subj.id}
                    className="rounded-2xl border border-[#0B192C]/8 bg-[#FAF7F0] px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B192C]"
                          style={{ backgroundColor: `${subj.accent}45` }}
                        >
                          {subj.code}
                        </span>
                        <span className="font-semibold text-[#0B192C]">
                          {getSubjectName(subj)}
                        </span>
                        <span className="rounded bg-[#0B192C]/8 px-1.5 py-0.5 font-mono text-[10px] text-[#475569]">
                          ×{subj.coeff}
                        </span>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#0B192C]">
                        {val.toFixed(1)}/20
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={20}
                      step={0.5}
                      value={val}
                      onChange={(e) =>
                        setGrades((prev) => ({
                          ...prev,
                          [subj.id]: parseFloat(e.target.value),
                        }))
                      }
                      className="mt-2 h-1.5 w-full cursor-pointer accent-[#0F766E]"
                    />
                  </div>
                );
              })}

              {/* EPS Coeff. 1 + Dispense */}
              <div className="rounded-2xl border border-dashed border-[#C49A45]/45 bg-[#FCF9F2] px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#0B192C]">
                    <input
                      type="checkbox"
                      checked={epsExempt}
                      onChange={(e) => setEpsExempt(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#0F766E]"
                    />
                    <span>{t.epsDispense}</span>
                  </label>
                  {!epsExempt && (
                    <span className="font-mono text-xs font-bold text-[#0B192C]">
                      {(grades.eps ?? 17).toFixed(1)}/20
                    </span>
                  )}
                </div>
                {!epsExempt && (
                  <div className="mt-2">
                    <p className="text-[11px] text-[#64748B]">{t.epsName}</p>
                    <input
                      type="range"
                      min={0}
                      max={20}
                      step={0.5}
                      value={grades.eps ?? 17}
                      onChange={(e) =>
                        setGrades((prev) => ({
                          ...prev,
                          eps: parseFloat(e.target.value),
                        }))
                      }
                      className="mt-1.5 h-1.5 w-full cursor-pointer accent-[#C49A45]"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Colonne droite : Priorité stratégique + Jauges rapides par matière */}
          <div className="space-y-6 lg:col-span-5">
            {recommendedNext && (
              <div className="rounded-3xl border border-[#C49A45]/45 bg-gradient-to-br from-[#0B192C] to-[#11313A] p-6 text-[#FAF7F0] shadow-lg">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5EEAD4]">
                  ★ {t.nextPriorityTag}
                </p>
                <p className="mt-1.5 text-xs text-[#FAF7F0]/75">
                  {t.nextPriorityDesc}
                </p>
                <div className="mt-4 rounded-2xl border border-[#C49A45]/35 bg-[#071322]/90 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#F3D689]">
                      {getSubjectName(recommendedNext.subject)} ·{" "}
                      {t.coeffShort} {recommendedNext.subject.coeff}
                    </span>
                    <span className="rounded bg-[#0F766E]/35 px-2 py-0.5 font-mono text-[10px] text-[#5EEAD4]">
                      {recommendedNext.unit.code}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-[#FAF7F0]">
                    {getUnitTitle(recommendedNext.unit)}
                  </h4>
                  <p className="mt-1 text-xs text-[#FAF7F0]/70">
                    {getUnitSummary(recommendedNext.unit)}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      launchUnitAi(
                        recommendedNext.subject,
                        recommendedNext.unit,
                        "sheet"
                      )
                    }
                    className="rounded-xl bg-[#C49A45] px-3 py-2 text-xs font-semibold text-[#0B192C] hover:bg-[#E2BC6B]"
                  >
                    ✦ {t.launchSheet}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      launchUnitAi(
                        recommendedNext.subject,
                        recommendedNext.unit,
                        "quiz"
                      )
                    }
                    className="rounded-xl border border-[#5EEAD4]/50 bg-[#0F766E]/30 px-3 py-2 text-xs font-semibold text-[#5EEAD4] hover:bg-[#0F766E]/55"
                  >
                    {t.launchQuiz}
                  </button>
                </div>
              </div>
            )}

            {/* Aperçu rapide de maîtrise par matière */}
            <div className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-[0_12px_30px_-10px_rgba(11,25,44,0.12)]">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0B192C]">
                  {t.tabs.program}
                </h3>
                <button
                  type="button"
                  onClick={() => setTab("program")}
                  className="text-xs font-semibold text-[#0F766E] hover:underline"
                >
                  {isRtl ? "عرض الكل ←" : "Tout ouvrir →"}
                </button>
              </div>
              <div className="mt-4 space-y-2.5">
                {CURRICULUM_3AS_MATH.map((subj) => {
                  const pct = getSubjectMasteryPct(subj);
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => {
                        setSelectedSubjectId(subj.id);
                        setTab("program");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl border border-transparent bg-[#FAF7F0] px-3 py-2 text-start transition-colors hover:border-[#C49A45]"
                    >
                      <span
                        className="w-10 shrink-0 rounded-md py-0.5 text-center font-mono text-[10px] font-bold text-[#0B192C]"
                        style={{ backgroundColor: `${subj.accent}45` }}
                      >
                        {subj.code}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="truncate font-semibold text-[#0B192C]">
                            {getSubjectName(subj)}
                          </span>
                          <span className="font-mono text-[11px] text-[#0F766E]">
                            {pct}%
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#0B192C]/10">
                          <div
                            style={{
                              width: `${pct}%`,
                              backgroundColor: subj.accent,
                            }}
                            className="h-full rounded-full transition-all duration-300"
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ONGLET 2 : EXPLORATEUR OFFICIEL MEN PAR CHAPITRE ==================== */}
      {tab === "program" && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sélecteur des 10 matières (9 Bac + Module Info) */}
          <div className="space-y-2 lg:col-span-4">
            {CURRICULUM_3AS_MATH.map((subj) => {
              const active = subj.id === selectedSubject.id;
              const pct = getSubjectMasteryPct(subj);
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setSelectedSubjectId(subj.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-start transition-all ${
                    active
                      ? "border-[#C49A45] bg-[#0B192C] text-[#FAF7F0] shadow-md"
                      : "border-[#0B192C]/10 bg-white text-[#0B192C] shadow-xs hover:border-[#C49A45]/60"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B192C]"
                        style={{ backgroundColor: `${subj.accent}55` }}
                      >
                        {subj.code}
                      </span>
                      {subj.coeff > 0 && (
                        <span
                          className={`font-mono text-[10px] ${
                            active ? "text-[#F3D689]" : "text-[#64748B]"
                          }`}
                        >
                          {t.coeffShort} {subj.coeff}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 truncate text-xs font-semibold sm:text-sm">
                      {getSubjectName(subj)}
                    </p>
                    <p
                      className={`text-[10px] ${
                        active ? "text-[#5EEAD4]" : "text-[#64748B]"
                      }`}
                    >
                      {subj.units.length} {t.unitsCount} · {pct}%
                    </p>
                  </div>

                  <span
                    className={`font-mono text-xs font-bold ${
                      active ? "text-[#F3D689]" : "text-[#0F766E]"
                    }`}
                  >
                    {pct}%
                  </span>
                </button>
              );
            })}
          </div>

          {/* Liste détaillée des unités MEN + 4 boutons IA par unité */}
          <div className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-[0_12px_30px_-10px_rgba(11,25,44,0.12)] lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#0B192C]/10 pb-4">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                  {getSubjectGroup(selectedSubject)} ·{" "}
                  {selectedSubject.coeff > 0
                    ? `${t.coeffShort} ${selectedSubject.coeff}`
                    : selectedSubject.code}
                </p>
                <h3 className="mt-1 text-2xl font-semibold text-[#0B192C]">
                  {getSubjectName(selectedSubject)}
                </h3>
                <p className="mt-1 text-xs text-[#475569]">
                  {locale === "ar"
                    ? selectedSubject.examTipAr
                    : locale === "en"
                    ? selectedSubject.examTipEn
                    : selectedSubject.examTipFr}
                </p>
              </div>
              <span className="shrink-0 rounded-xl bg-[#FAF7F0] px-3 py-1.5 font-mono text-xs font-semibold text-[#0B192C]">
                ⏱{" "}
                {locale === "ar"
                  ? selectedSubject.examDurationAr
                  : locale === "en"
                  ? selectedSubject.examDurationEn
                  : selectedSubject.examDurationFr}
              </span>
            </div>

            <p className="mt-3 text-[11px] text-[#64748B]">
              ✦ {t.clickToCycle}
            </p>

            <div className="mt-3 space-y-3.5">
              {selectedSubject.units.map((unit) => {
                const lvl = mastery[unit.id] ?? 0;
                return (
                  <article
                    key={unit.id}
                    className="rounded-2xl border border-[#0B192C]/10 bg-[#FCF9F2] p-4 transition-all hover:border-[#C49A45]/60 hover:shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#0B192C] px-2 py-0.5 font-mono text-[10px] font-bold text-[#F3D689]">
                          {unit.code}
                        </span>
                        {unit.hoursLabel && (
                          <span className="rounded-md bg-[#0F766E]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0F766E]">
                            {unit.hoursLabel}
                          </span>
                        )}
                        {unit.mathSpecific && (
                          <span className="rounded-md bg-[#C49A45]/20 px-2 py-0.5 text-[10px] font-semibold text-[#8A6216]">
                            ★ {t.mathSpecificBadge}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => cycleMastery(unit.id)}
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all hover:scale-[1.03] ${MASTERY_STYLES[lvl]}`}
                      >
                        {t.masteryLevels[lvl]}
                      </button>
                    </div>

                    <h4 className="mt-2.5 text-sm font-semibold text-[#0B192C] sm:text-base">
                      {getUnitTitle(unit)}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {getUnitSummary(unit)}
                    </p>

                    {/* 4 boutons IA contextuels en 1 clic */}
                    <div className="mt-3.5 flex flex-wrap gap-2 border-t border-[#0B192C]/8 pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          launchUnitAi(selectedSubject, unit, "sheet")
                        }
                        className="rounded-lg bg-[#0B192C] px-3 py-1.5 text-[11px] font-semibold text-[#F3D689] hover:bg-[#17355C]"
                      >
                        ✦ {t.launchSheet}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          launchUnitAi(selectedSubject, unit, "quiz")
                        }
                        className="rounded-lg border border-[#0F766E]/45 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white"
                      >
                        {t.launchQuiz}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          launchUnitAi(selectedSubject, unit, "method")
                        }
                        className="rounded-lg border border-[#C49A45]/45 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#8A6216] hover:bg-[#C49A45] hover:text-[#0B192C]"
                      >
                        {t.launchMethod}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          launchUnitAi(selectedSubject, unit, "socratic")
                        }
                        className="rounded-lg border border-[#0B192C]/20 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0B192C] hover:border-[#0B192C]"
                      >
                        {t.launchCoach}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== ONGLET 3 : SALLE FOCUS & PLANIFICATEUR ==================== */}
      {tab === "focus" && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Chronomètre Pomodoro / Bac Blanc */}
          <div className="rounded-3xl border border-[#C49A45]/40 bg-gradient-to-br from-[#0B192C] to-[#0E2F38] p-6 text-[#FAF7F0] shadow-lg lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-[#F3D689]">
                {t.focusTitle}
              </h3>
              <span className="rounded-full bg-[#0F766E]/35 px-3 py-1 font-mono text-[10px] text-[#5EEAD4]">
                {focusSessionsDone} {t.completedSessions}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {FOCUS_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectFocusPreset(p)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    presetId === p.id
                      ? "bg-[#C49A45] text-[#0B192C]"
                      : "border border-[#C49A45]/30 bg-[#071322] text-[#FAF7F0]/80 hover:border-[#5EEAD4]"
                  }`}
                >
                  {locale === "ar"
                    ? p.labelAr
                    : locale === "en"
                    ? p.labelEn
                    : p.labelFr}
                </button>
              ))}
            </div>

            {/* Cadran circulaire */}
            <div className="my-6 flex flex-col items-center">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-4 border-[#16314F] bg-[#071322]">
                <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#5EEAD4"
                    strokeWidth="4"
                    strokeDasharray={339.3}
                    strokeDashoffset={339.3 * (1 - timerPct / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-mono text-4xl font-bold tracking-wider text-[#FAF7F0]">
                  {minsStr}:{secsStr}
                </span>
              </div>

              <div className="mt-5 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="rounded-xl bg-[#C49A45] px-5 py-2 text-xs font-semibold text-[#0B192C] hover:bg-[#E2BC6B]"
                >
                  {timerRunning ? t.pauseBtn : t.startBtn}
                </button>
                <button
                  type="button"
                  onClick={() => selectFocusPreset(activePreset)}
                  className="rounded-xl border border-[#C49A45]/40 bg-[#071322] px-4 py-2 text-xs font-semibold text-[#FAF7F0] hover:border-[#5EEAD4]"
                >
                  {t.resetBtn}
                </button>
              </div>
            </div>

            <div className="border-t border-[#C49A45]/25 pt-4">
              <label className="block font-mono text-[10px] uppercase tracking-wider text-[#5EEAD4]">
                {t.focusSubjectLabel}
              </label>
              <select
                value={focusUnitKey}
                onChange={(e) => setFocusUnitKey(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#C49A45]/35 bg-[#071322] px-3 py-2 text-xs text-[#FAF7F0] focus:border-[#5EEAD4] focus:outline-none"
              >
                {allUnitsFlat.map(({ subject, unit }) => (
                  <option key={unit.id} value={unit.id}>
                    [{subject.code}] {getUnitTitle(unit)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Plan hebdomadaire intelligent */}
          <div className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-[0_12px_30px_-10px_rgba(11,25,44,0.12)] lg:col-span-7">
            <h3 className="text-lg font-semibold text-[#0B192C]">
              {t.weeklyPlanTitle}
            </h3>
            <p className="mt-1 text-xs text-[#64748B]">{t.weeklyPlanSub}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {weeklyPlan.map(({ day, item }) => {
                if (!item) return null;
                return (
                  <div
                    key={day}
                    className="flex flex-col justify-between rounded-2xl border border-[#0B192C]/10 bg-[#FAF7F0] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#0F766E]">
                          {day}
                        </span>
                        <span
                          className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B192C]"
                          style={{ backgroundColor: `${item.subject.accent}45` }}
                        >
                          {item.subject.code} · ×{item.subject.coeff}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-[#0B192C]">
                        {getUnitTitle(item.unit)}
                      </p>
                      <p className="mt-1 text-[11px] text-[#64748B]">
                        {getSubjectName(item.subject)}
                      </p>
                    </div>

                    <div className="mt-3 flex gap-1.5 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          launchUnitAi(item.subject, item.unit, "sheet")
                        }
                        className="flex-1 rounded-lg bg-[#0B192C] px-2.5 py-1.5 text-[10px] font-semibold text-[#F3D689] hover:bg-[#17355C]"
                      >
                        ✦ {t.launchSheet}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          launchUnitAi(item.subject, item.unit, "quiz")
                        }
                        className="rounded-lg border border-[#0F766E]/45 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white"
                      >
                        {t.launchQuiz}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== ONGLET 4 : GUIDE & BARÈME OFFICIEL BAC ==================== */}
      {tab === "exam" && (
        <div className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-[0_12px_30px_-10px_rgba(11,25,44,0.12)]">
          <h3 className="text-lg font-semibold text-[#0B192C]">
            {t.examGuideTitle}
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {bacSubjects.map((subj) => {
              const weightPct = ((subj.coeff / totalCoeff) * 100).toFixed(1);
              return (
                <article
                  key={subj.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#0B192C]/10 bg-[#FCF9F2] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-md px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0B192C]"
                        style={{ backgroundColor: `${subj.accent}50` }}
                      >
                        {subj.code} · {t.coeffShort} {subj.coeff}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#0F766E]">
                        {weightPct}% ·{" "}
                        {locale === "ar"
                          ? subj.examDurationAr
                          : locale === "en"
                          ? subj.examDurationEn
                          : subj.examDurationFr}
                      </span>
                    </div>

                    <h4 className="mt-3 text-base font-semibold text-[#0B192C]">
                      {getSubjectName(subj)}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {locale === "ar"
                        ? subj.examTipAr
                        : locale === "en"
                        ? subj.examTipEn
                        : subj.examTipFr}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => launchBacMock(subj)}
                    className="mt-4 w-full rounded-xl bg-[#0B192C] px-3 py-2 text-xs font-semibold text-[#F3D689] transition-colors hover:bg-[#17355C]"
                  >
                    ✦ {t.generateMockBtn}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
