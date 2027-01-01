"use client";

import FloatingVisitorAi from "@/components/floating-visitor-ai";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import VisitorAiBox from "@/components/visitor-ai-box";
import {
  AhmedBeyArchCrown,
  AnimatedCounter,
  BeyArcadeDivider,
  ConstantineCatenaryCanvas,
  EasternAlgeriaMap,
  FloatingMathField,
  KhatamPatternOverlay,
  LyceeEmblem,
  ScrollReveal,
  ZelligeRosette,
} from "@/components/constantine-motifs";

type Locale = "fr" | "ar";

type Announcement = {
  id: string;
  title_fr: string;
  title_ar: string | null;
  content_fr: string;
  content_ar: string | null;
  category: string;
  created_at: string;
};

type MathChallenge = {
  id: string;
  week_label: string;
  title_fr: string;
  title_ar: string | null;
  problem_latex: string;
  hints: unknown;
};

type RagDocument = {
  id: string;
  title: string;
  category: string;
  content: string;
};

const PILLAR_THEMES = [
  {
    headerBg: "from-[#0B192C] to-[#1D4E89]",
    accent: "#38BDF8",
    badgeText: "text-[#1D4E89]",
    badgeBg: "bg-[#1D4E89]/10",
    borderHover: "hover:border-[#1D4E89]",
  },
  {
    headerBg: "from-[#092425] to-[#0F766E]",
    accent: "#2DD4BF",
    badgeText: "text-[#0F766E]",
    badgeBg: "bg-[#0F766E]/10",
    borderHover: "hover:border-[#0F766E]",
  },
  {
    headerBg: "from-[#1A1610] to-[#6E4F16]",
    accent: "#F3D689",
    badgeText: "text-[#9A742B]",
    badgeBg: "bg-[#C49A45]/15",
    borderHover: "hover:border-[#C49A45]",
  },
  {
    headerBg: "from-[#2A1512] to-[#9A422B]",
    accent: "#FDBA74",
    badgeText: "text-[#B85D3B]",
    badgeBg: "bg-[#B85D3B]/12",
    borderHover: "hover:border-[#B85D3B]",
  },
] as const;

const COPY = {
  fr: {
    brand: "Lycée Régional des Mathématiques",
    subBrand: "Sadek Hamani · Constantine",
    navHistory: "Histoire",
    navAdmissions: "Est Algérien & Admissions",
    navChallenge: "Défi Maths",
    navNews: "Palmarès",
    login: "Espace Membre",
    portal: "Mon Espace",
    historyMenuIntro: "Parcours scrollytelling en 4 actes",
    historyChapters: [
      {
        num: "I",
        slug: "mathematiques",
        title: "Histoire des Mathématiques",
        subtitle: "De la géométrie antique aux théorèmes modernes",
        excerpt:
          "Découvrez en mouvement comment l’humanité a bâti le langage le plus pur de la raison.",
      },
      {
        num: "II",
        slug: "constantine",
        title: "Constantine, cité du savoir",
        subtitle: "Ibn al-Qunfudh, foyers savants & ponts suspendus",
        excerpt:
          "De l’astronomie médiévale à la courbe de la chaînette au-dessus du Rhumel.",
      },
      {
        num: "III",
        slug: "sadek-hamani",
        title: "Sadek Hamani",
        subtitle: "Figure emblématique d’El Tarbiya wa El Taâlim",
        excerpt:
          "Portrait animé d’un bâtisseur d’éducation constantinois dont le nom inspire l’exigence.",
      },
      {
        num: "IV",
        slug: "lycee",
        title: "L’Histoire du Lycée",
        subtitle: "Inauguré le 3 octobre 2024 à Daksi Abdeslam",
        excerpt:
          "Naissance du pôle régional de l’Est et du Sud-Est, premiers trophées et avenir.",
      },
    ],
    eyebrow: "Pôle Régional d’Excellence · Est & Sud-Est Algérien",
    heroTitle: "Là où l’âme savante de Constantine rencontre la beauté des mathématiques.",
    heroSubtitle:
      "Inauguré en octobre 2024 à la Cité Daksi Abdeslam, le Lycée Régional des Mathématiques Sadek Hamani fédère les jeunes talents scientifiques de tout l’Est et du Sud-Est algérien.",
    ctaHistory: "Lancer le voyage Histoire",
    ctaAdmissions: "Explorer la carte de l’Est",
    stats: [
      { start: 2000, end: 2024, prefix: "", suffix: "", label: "Année d’inauguration officielle", accent: "text-[#F3D689]" },
      { start: 0, end: 21, prefix: "", suffix: "", label: "Wilayas sur la carte régionale", accent: "text-[#5EEAD4]" },
      { start: 0, end: 1, prefix: "N°", suffix: "", label: "Finale wilaya inter-lycées", accent: "text-[#FDBA74]" },
      { start: 0, end: 100, prefix: "", suffix: "%", label: "Données scolaires cloisonnées", accent: "text-[#93C5FD]" },
    ],
    historySectionTag: "Architecture & Mémoire",
    historySectionTitle: "Quatre piliers sous les arcs du Palais",
    historySectionDesc:
      "Chaque pilier porte une nuance du patrimoine constantinois et déroule son récit en mouvement au fil de votre lecture.",
    openChapter: "Ouvrir l’acte",
    admissionsTag: "Rayonnement Est & Sud-Est",
    admissionsTitle: "Un pôle ouvert sur tout l’Est algérien",
    admissionsSubtitle:
      "Du littoral méditerranéen aux Aurès et aux portes du Sud-Est, les élèves admis après le BEM rejoignent Constantine par classement à la moyenne pondérée.",
    simTitle: "Simulateur pédagogique de moyenne pondérée",
    simNote:
      "Outil indicatif à but pédagogique uniquement : seul le barème annuel officiel du Ministère de l’Éducation nationale fait foi.",
    simBem: "Moyenne générale du BEM",
    simMath: "Note de Mathématiques",
    simPhys: "Note de Sciences Physiques",
    simResultLabel: "Indice estimatif",
    searchPlaceholder: "Rechercher dans les documents : BEM, internat, admission...",
    quickTopics: ["Admission", "Internat", "BEM"],
    sourceLabel: "Document officiel de l’administration",
    noDocs: "Aucun document trouvé pour ce mot-clé.",
    challengeTag: "Tableau de Séminaire",
    challengeTitle: "Défi Maths de la semaine",
    challengeSubtitle:
      "Prenez le temps de chercher sur l’ardoise interactive ci-dessous avant de débloquer les indices progressifs.",
    revealHint: "Dévoiler l’indice suivant",
    allHintsShown: "Tous les indices sont dévoilés",
    hintLabel: "Indice",
    openScratchpad: "Ouvrir l’ardoise de brouillon",
    closeScratchpad: "Fermer l’ardoise",
    clearBoard: "Effacer",
    scratchpadHint: "Dessinez vos schémas ou équations (reste 100 % sur votre appareil).",
    noChallenge: "Le prochain problème de la semaine arrive très bientôt.",
    newsTag: "Palmarès & Vie du Lycée",
    newsTitle: "Distinctions & actualités officielles",
    trophyBadge: "Trophée Wilaya",
    trophyTitle: "1re place — Finale de wilaya du concours inter-lycées",
    trophyDesc:
      "Les élèves du Lycée Régional des Mathématiques Sadek Hamani se sont illustrés en remportant la finale de wilaya de Constantine, affirmant dès ses débuts la vocation d’excellence de l’établissement.",
    noNews: "Aucune annonce publique supplémentaire pour le moment.",
    footerNote:
      "Cité Daksi Abdeslam, Constantine — Plateforme institutionnelle sécurisée (aucune donnée d’élève exposée publiquement).",
    easterTitle: "Géométrie secrète de Constantine",
    easterDesc:
      "Ce site associe trois géométries emblématiques : la chaînette y = a·cosh(x/a) des ponts suspendus, les arcs polylobés du Palais d’Ahmed Bey et le pavage zellige octogonal Khatam de groupe diédral D₈.",
    close: "Fermer",
    loading: "Synchronisation...",
  },
  ar: {
    brand: "الثانوية الجهوية للرياضيات",
    subBrand: "الصادق حماني · قسنطينة",
    navHistory: "التاريخ",
    navAdmissions: "الشرق الجزائري والقبول",
    navChallenge: "تحدي الرياضيات",
    navNews: "التتويجات",
    login: "فضاء الأعضاء",
    portal: "فضائي الخاص",
    historyMenuIntro: "رحلة تفاعلية عبر التمرير في 4 محطات",
    historyChapters: [
      {
        num: "I",
        slug: "mathematiques",
        title: "تاريخ الرياضيات",
        subtitle: "من الهندسة القديمة إلى المبرهنات المعاصرة",
        excerpt:
          "اكتشف بحركة متدرجة كيف صاغ الإنسان أدق لغة كونية لفهم العالم.",
      },
      {
        num: "II",
        slug: "constantine",
        title: "قسنطينة، مدينة العلم",
        subtitle: "ابن القنفذ، الحواضر العلمية والجسور المعلقة",
        excerpt:
          "من الفلك والحساب في العصر الوسيط إلى معادلة الجسور فوق وادي الرمال.",
      },
      {
        num: "III",
        slug: "sadek-hamani",
        title: "الصادق حماني",
        subtitle: "أحد أعلام مدرسة التربية والتعليم بقسنطينة",
        excerpt:
          "قصة تفاعلية لشخصية تربوية قسنطينية جسدت قيم الصرامة العلمية.",
      },
      {
        num: "IV",
        slug: "lycee",
        title: "تاريخ الثانوية",
        subtitle: "دُشّنت في 3 أكتوبر 2024 بحي الدقسي عبد السلام",
        excerpt:
          "نشأة القطب الجهوي للشرق والجنوب الشرقي وأولى التتويجات الولائية.",
      },
    ],
    eyebrow: "قطب امتياز جهوي · الشرق والجنوب الشرقي الجزائري",
    heroTitle: "حيث تلتقي روح قسنطينة العالمة بجمال الرياضيات.",
    heroSubtitle:
      "دُشّنت الثانوية الجهوية للرياضيات الصادق حماني في أكتوبر 2024 بحي الدقسي عبد السلام، لتجمع نخب التلاميذ العلميين من كل ولايات الشرق والجنوب الشرقي.",
    ctaHistory: "ابدأ رحلة التاريخ",
    ctaAdmissions: "استكشف خريطة الشرق",
    stats: [
      { start: 2000, end: 2024, prefix: "", suffix: "", label: "سنة التدشين الرسمي", accent: "text-[#F3D689]" },
      { start: 0, end: 21, prefix: "", suffix: "", label: "ولاية على الخريطة الجهوية", accent: "text-[#5EEAD4]" },
      { start: 0, end: 1, prefix: "#", suffix: "", label: "المرتبة الأولى ما بين الثانويات", accent: "text-[#FDBA74]" },
      { start: 0, end: 100, prefix: "", suffix: "%", label: "حماية وعزل للبيانات المدرسية", accent: "text-[#93C5FD]" },
    ],
    historySectionTag: "العمارة والذاكرة",
    historySectionTitle: "أربع ركائز تحت أقواس قصر الباي",
    historySectionDesc:
      "يحمل كل فصل لوناً من التراث القسنطيني ويروي قصته بحركة متدرجة مع كل تمرير.",
    openChapter: "افتح الفصل",
    admissionsTag: "الإشعاع الجهوي",
    admissionsTitle: "قطب علمي منفتح على كل الشرق الجزائري",
    admissionsSubtitle:
      "من الساحل المتوسطي إلى الأوراس وبوابات الجنوب الشرقي، يلتحق التلاميذ المتفوقون بعد شهادة التعليم المتوسط وفق الترتيب بالمعدل الموزون.",
    simTitle: "محاكي تربوي لمبدأ المعدل الموزون",
    simNote:
      "أداة توضيحية فقط: يظل المقياس الرسمي السنوي الصادر عن وزارة التربية الوطنية هو المرجع الوحيد.",
    simBem: "معدل شهادة التعليم المتوسط",
    simMath: "علامة الرياضيات",
    simPhys: "علامة العلوم الفيزيائية",
    simResultLabel: "المؤشر التقديري",
    searchPlaceholder: "ابحث في الوثائق: القبول، النظام الداخلي، BEM...",
    quickTopics: ["Admission", "Internat", "BEM"],
    sourceLabel: "وثيقة رسمية من الإدارة",
    noDocs: "لا توجد وثيقة مطابقة حالياً.",
    challengeTag: "سبورة السيمينار",
    challengeTitle: "تحدي الرياضيات الأسبوعي",
    challengeSubtitle:
      "جرّب الحل على اللوحة التفاعلية بالأسفل قبل كشف التلميحات المتدرجة.",
    revealHint: "إظهار التلميح التالي",
    allHintsShown: "تم عرض جميع التلميحات",
    hintLabel: "تلميح",
    openScratchpad: "فتح لوحة المسودة",
    closeScratchpad: "إغلاق اللوحة",
    clearBoard: "مسح",
    scratchpadHint: "ارسم أشكالك ومعادلاتك مباشرة (تبقى على جهازك فقط).",
    noChallenge: "سيتم نشر تحدي الأسبوع الجديد قريباً.",
    newsTag: "التتويجات وحياة الثانوية",
    newsTitle: "الإنجازات والمستجدات الرسمية",
    trophyBadge: "تتويج ولائي",
    trophyTitle: "المرتبة الأولى — نهائي مسابقة ما بين الثانويات بقسنطينة",
    trophyDesc:
      "تألق تلاميذ الثانوية الجهوية للرياضيات الصادق حماني بانتزاع المرتبة الأولى ولائياً، تأكيداً لمسار التميز العلمي منذ الانطلاقة.",
    noNews: "لا توجد إعلانات عمومية إضافية حالياً.",
    footerNote:
      "حي الدقسي عبد السلام، قسنطينة — منصة مؤسساتية آمنة لا تعرض أي بيانات شخصية للتلاميذ.",
    easterTitle: "الهندسة السرية لقسنطينة",
    easterDesc:
      "تجمع هذه المنصة ثلاث بصمات هندسية: منحنى السلسلة y = a·cosh(x/a) للجسور المعلقة، الأقواس المفصصة لقصر أحمد باي، وزخرفة النجمة الثمانية ذات التناظر D₈.",
    close: "إغلاق",
    loading: "جارٍ التحميل...",
  },
} as const;

function renderMathSegment(expr: string, keyPrefix: string) {
  const tokens = expr.split(/(\^\{[^}]+\}|_\{[^}]+\}|\^[a-zA-Z0-9]|_[a-zA-Z0-9])/g);
  return tokens.map((tok, idx) => {
    if (tok.startsWith("^{") && tok.endsWith("}")) {
      return (
        <sup key={`${keyPrefix}-${idx}`} className="text-[0.72em]">
          {tok.slice(2, -1)}
        </sup>
      );
    }
    if (tok.startsWith("_{") && tok.endsWith("}")) {
      return (
        <sub key={`${keyPrefix}-${idx}`} className="text-[0.72em]">
          {tok.slice(2, -1)}
        </sub>
      );
    }
    if (tok.startsWith("^") && tok.length === 2) {
      return (
        <sup key={`${keyPrefix}-${idx}`} className="text-[0.72em]">
          {tok.slice(1)}
        </sup>
      );
    }
    if (tok.startsWith("_") && tok.length === 2) {
      return (
        <sub key={`${keyPrefix}-${idx}`} className="text-[0.72em]">
          {tok.slice(1)}
        </sub>
      );
    }
    return <span key={`${keyPrefix}-${idx}`}>{tok}</span>;
  });
}

function renderMathText(text: string) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, i) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return (
        <span key={i} className="px-0.5 font-serif italic text-[#F3D689]">
          {renderMathSegment(part.slice(1, -1), `m-${i}`)}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function PublicHome() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [challenge, setChallenge] = useState<MathChallenge | null>(null);
  const [docs, setDocs] = useState<RagDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Barre de progression de lecture en haut d'écran
  const [scrollProgress, setScrollProgress] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);

  // Défi Maths & Brouillon
  const [hintsVisible, setHintsVisible] = useState(0);
  const [showBoard, setShowBoard] = useState(false);
  const [penColor, setPenColor] = useState<"#FAF7F0" | "#F3D689" | "#5EEAD4" | "#FDBA74">("#FAF7F0");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  // Simulateur & Documents
  const [bemAvg, setBemAvg] = useState(17.5);
  const [mathScore, setMathScore] = useState(19.0);
  const [physScore, setPhysScore] = useState(18.0);
  const [query, setQuery] = useState("");
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const t = COPY[locale];
  const isRtl = locale === "ar";

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let mounted = true;
    const supabase = createClient();

    async function loadPublicData() {
      try {
        const [userRes, annRes, chalRes, docsRes] = await Promise.all([
          supabase.auth.getUser(),
          supabase
            .from("announcements_incidents")
            .select("id, title_fr, title_ar, content_fr, content_ar, category, created_at")
            .eq("is_public", true)
            .order("created_at", { ascending: false })
            .limit(4),
          supabase
            .from("math_challenges")
            .select("id, week_label, title_fr, title_ar, problem_latex, hints")
            .eq("is_active", true)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle(),
          supabase
            .from("rag_documents")
            .select("id, title, category, content")
            .eq("is_public", true)
            .order("created_at", { ascending: true }),
        ]);

        if (!mounted) return;
        setIsLoggedIn(Boolean(userRes.data?.user));
        if (annRes.data) setAnnouncements(annRes.data);
        if (chalRes.data) setChallenge(chalRes.data);
        if (docsRes.data) setDocs(docsRes.data);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadPublicData();
    return () => {
      mounted = false;
    };
  }, []);

  const hintsList: string[] = Array.isArray(challenge?.hints)
    ? challenge.hints.filter((h): h is string => typeof h === "string")
    : [];

  const filteredDocs = docs.filter((doc) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      doc.title.toLowerCase().includes(q) ||
      doc.category.toLowerCase().includes(q) ||
      doc.content.toLowerCase().includes(q)
    );
  });

  const weightedIndex = ((bemAvg * 2 + mathScore * 2 + physScore) / 5).toFixed(2);

  function getCanvasCoords(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const { x, y } = getCanvasCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCanvasCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function handlePointerUp() {
    drawingRef.current = false;
  }

  function clearScratchpad() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  const headingFontStyle = {
    fontFamily: isRtl
      ? "var(--font-serif-ar), Georgia, serif"
      : "var(--font-serif-fr), Georgia, serif",
  };

  const bodyFontStyle = {
    fontFamily: isRtl
      ? "var(--font-sans-ar), system-ui, sans-serif"
      : "var(--font-sans-fr), system-ui, sans-serif",
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={bodyFontStyle}
      className="min-h-screen bg-[#FAF7F0] text-[#0B192C] selection:bg-[#0F766E] selection:text-white"
    >
      {/* Barre de progression dorée / émeraude au défilement */}
      <div className="fixed left-0 top-0 z-[60] h-[3px] w-full bg-transparent">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#14B8A6] via-[#E8C87D] to-[#D97757] transition-[width] duration-150"
        />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#C49A45]/25 bg-[#0B192C]/92 text-[#FAF7F0] shadow-[0_8px_30px_rgba(6,16,30,0.28)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link href="/" className="group flex items-center gap-3">
            <LyceeEmblem className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:rotate-12" />
            <div className="leading-tight">
              <p
                style={headingFontStyle}
                className="text-base font-semibold tracking-wide text-[#FAF7F0] sm:text-lg"
              >
                {t.brand}
              </p>
              <p className="text-[11px] tracking-wide text-[#5EEAD4]">
                {t.subBrand}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[#FAF7F0]/85 md:flex">
            <div className="relative">
              <button
                type="button"
                onClick={() => setHistoryOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 py-2 transition-colors hover:text-[#F3D689]"
              >
                <span>{t.navHistory}</span>
                <span className="text-[10px] text-[#5EEAD4]">▾</span>
              </button>

              {historyOpen && (
                <div
                  onMouseLeave={() => setHistoryOpen(false)}
                  className={`absolute top-full mt-2 w-80 rounded-2xl border border-[#C49A45]/40 bg-[#0B192C]/98 p-3 shadow-2xl backdrop-blur-lg ${
                    isRtl ? "right-0" : "left-0"
                  }`}
                >
                  <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5EEAD4]">
                    {t.historyMenuIntro}
                  </p>
                  <div className="space-y-1">
                    {t.historyChapters.map((ch, idx) => (
                      <Link
                        key={ch.slug}
                        href={`/histoire#${ch.slug}`}
                        onClick={() => setHistoryOpen(false)}
                        className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#132B47]"
                      >
                        <span
                          style={{
                            ...headingFontStyle,
                            color: PILLAR_THEMES[idx].accent,
                          }}
                          className="mt-0.5 w-6 shrink-0 text-sm font-bold"
                        >
                          {ch.num}.
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-[#FAF7F0]">
                            {ch.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#FAF7F0]/60">
                            {ch.subtitle}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#admissions" className="transition-colors hover:text-[#F3D689]">
              {t.navAdmissions}
            </a>
            <a href="#defi" className="transition-colors hover:text-[#F3D689]">
              {t.navChallenge}
            </a>
            <a href="#actualites" className="transition-colors hover:text-[#F3D689]">
              {t.navNews}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLocale(locale === "fr" ? "ar" : "fr")}
              className="rounded-lg border border-[#14B8A6]/45 bg-[#0F766E]/20 px-3 py-1.5 text-xs font-medium text-[#5EEAD4] transition-colors hover:border-[#5EEAD4] hover:bg-[#0F766E]/35"
            >
              {locale === "fr" ? "العربية" : "FR"}
            </button>
            <Link
              href={isLoggedIn ? "/portal" : "/login"}
              className="btn-prestige-shimmer inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#C49A45] to-[#E0B862] px-3.5 py-1.5 text-xs font-semibold text-[#0B192C] shadow-md transition-transform hover:scale-[1.02]"
            >
              <span>{isLoggedIn ? t.portal : t.login}</span>
              <span aria-hidden="true">{isRtl ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO IMMERSIF — Lueurs émeraude/saphir/ocre, symboles flottants & pont interactif */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#081424] via-[#0B1E36] to-[#0D2C3A] text-[#FAF7F0]">
        <KhatamPatternOverlay
          color="#C49A45"
          accentColor="#14B8A6"
          opacity={0.07}
          patternId="khatam-hero-bg"
        />
        <FloatingMathField tone="dark" />

        {/* Lueurs d'ambiance subtiles */}
        <div
          aria-hidden="true"
          className="animate-ambient-orb pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#1D4E89]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-ambient-orb pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-[#0F766E]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-ambient-orb pointer-events-none absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-[#B85D3B]/18 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pb-20 sm:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Texte principal */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/45 bg-[#0F766E]/20 px-4 py-1.5 text-xs font-medium text-[#5EEAD4] shadow-sm backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#5EEAD4] shadow-[0_0_8px_#5EEAD4]" />
                <span>{t.eyebrow}</span>
              </div>

              <h1
                style={headingFontStyle}
                className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-[#FAF7F0] sm:text-5xl lg:text-[3.5rem]"
              >
                {t.heroTitle}
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#FAF7F0]/80 sm:text-base">
                {t.heroSubtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#histoire"
                  className="btn-prestige-shimmer inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#C49A45] via-[#DFB763] to-[#C49A45] px-6 py-3 text-sm font-semibold text-[#0B192C] shadow-[0_10px_30px_-8px_rgba(196,154,69,0.65)] transition-transform hover:-translate-y-0.5"
                >
                  {t.ctaHistory}
                </a>
                <a
                  href="#admissions"
                  className="inline-flex items-center justify-center rounded-xl border border-[#5EEAD4]/40 bg-[#0F766E]/15 px-6 py-3 text-sm font-medium text-[#FAF7F0] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#5EEAD4] hover:bg-[#0F766E]/30"
                >
                  {t.ctaAdmissions}
                </a>
              </div>
            </div>

            {/* Blueprint animé du Pont de Constantine */}
            <div className="lg:col-span-6">
              <ConstantineCatenaryCanvas />
            </div>
          </div>

          {/* 4 compteurs animés qui défilent jusqu'à leur valeur */}
          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[#C49A45]/25 pt-8 sm:grid-cols-4">
            {t.stats.map((item) => (
              <div
                key={item.label}
                className="group rounded-2xl border border-[#C49A45]/25 bg-[#0A192E]/75 px-5 py-4 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#5EEAD4]/55"
              >
                <p
                  style={headingFontStyle}
                  className={`text-2xl font-bold sm:text-3xl ${item.accent}`}
                >
                  <AnimatedCounter
                    start={item.start}
                    end={item.end}
                    prefix={item.prefix}
                    suffix={item.suffix}
                  />
                </p>
                <p className="mt-1 text-xs text-[#FAF7F0]/75">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Frise d'arches polylobées avec cabochons zellige */}
        <BeyArcadeDivider />
      </section>

      <main className="relative overflow-hidden">
        {/* Rosaces décoratives tournantes en arrière-plan clair */}
        <div className="pointer-events-none absolute -right-12 top-24 opacity-25">
          <ZelligeRosette className="h-44 w-44" />
        </div>
        <div className="pointer-events-none absolute -left-14 top-[42%] opacity-20">
          <ZelligeRosette className="h-52 w-52" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl space-y-28 px-6 py-24">
          {/* SECTION 1 — LES 4 PILIERS D'HISTOIRE EN ARCS COLORÉS DU PALAIS D'AHMED BEY */}
          <section id="histoire" className="scroll-mt-24">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F766E]">
                {t.historySectionTag}
              </p>
              <h2
                style={headingFontStyle}
                className="mt-2 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl"
              >
                {t.historySectionTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3A475A]">
                {t.historySectionDesc}
              </p>
            </ScrollReveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {t.historyChapters.map((chapter, idx) => {
                const theme = PILLAR_THEMES[idx];
                return (
                  <ScrollReveal key={chapter.slug} delay={idx * 100}>
                    <Link
                      href={`/histoire#${chapter.slug}`}
                      className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#C49A45]/25 bg-white shadow-[0_14px_34px_-16px_rgba(11,25,44,0.16)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_50px_-18px_rgba(11,25,44,0.28)] ${theme.borderHover}`}
                    >
                      <div>
                        {/* Couronne architecturale colorée (Palais d'Ahmed Bey) */}
                        <div className={`bg-gradient-to-br ${theme.headerBg} px-3 pt-4`}>
                          <AhmedBeyArchCrown
                            stroke="#F3D689"
                            accent={theme.accent}
                            className="h-16 w-full transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="p-6">
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-serif text-lg font-bold ${theme.badgeBg} ${theme.badgeText}`}
                          >
                            {chapter.num}
                          </span>
                          <h3
                            style={headingFontStyle}
                            className="mt-3 text-xl font-semibold leading-snug text-[#0B192C]"
                          >
                            {chapter.title}
                          </h3>
                          <p className={`mt-1 text-xs font-semibold ${theme.badgeText}`}>
                            {chapter.subtitle}
                          </p>
                          <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                            {chapter.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#0B192C]/8 bg-[#FAF7F0]/60 px-6 py-3.5 text-xs font-semibold text-[#0B192C]">
                        <span>{t.openChapter}</span>
                        <span className="text-[#C49A45] transition-transform duration-300 group-hover:translate-x-1.5">
                          {isRtl ? "←" : "→"}
                        </span>
                      </div>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </section>

          {/* SECTION 2 — CARTE DE TOUT L'EST ALGÉRIEN, SIMULATEUR & DOCUMENTS OFFICIELS */}
          <section id="admissions" className="scroll-mt-24">
            <ScrollReveal className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
                {t.admissionsTag}
              </p>
              <h2
                style={headingFontStyle}
                className="mt-2 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl"
              >
                {t.admissionsTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3A475A]">
                {t.admissionsSubtitle}
              </p>
            </ScrollReveal>

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              {/* Carte interactive complète de l'Est algérien */}
              <ScrollReveal className="lg:col-span-7">
                <EasternAlgeriaMap isRtl={isRtl} />
              </ScrollReveal>

              {/* Simulateur pédagogique + Documents officiels Supabase */}
              <ScrollReveal delay={120} className="space-y-6 lg:col-span-5">
                <div className="rounded-3xl border border-[#C49A45]/30 bg-white p-6 shadow-[0_14px_34px_-16px_rgba(11,25,44,0.14)]">
                  <div className="flex items-center justify-between gap-4 border-b border-[#0B192C]/10 pb-4">
                    <h3
                      style={headingFontStyle}
                      className="text-xl font-semibold text-[#0B192C]"
                    >
                      {t.simTitle}
                    </h3>
                    <div className="rounded-xl bg-gradient-to-br from-[#0B192C] to-[#0F766E] px-3.5 py-2 text-center shadow-md">
                      <p className="text-[9px] uppercase tracking-wider text-[#5EEAD4]">
                        {t.simResultLabel}
                      </p>
                      <p className="font-mono text-base font-bold text-[#FAF7F0]">
                        {weightedIndex}/20
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4 text-xs">
                    <div>
                      <div className="flex justify-between font-medium text-[#0B192C]">
                        <span>{t.simBem}</span>
                        <span className="font-mono font-semibold text-[#1D4E89]">
                          {bemAvg.toFixed(1)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="14"
                        max="20"
                        step="0.25"
                        value={bemAvg}
                        onChange={(e) => setBemAvg(Number(e.target.value))}
                        className="mt-1.5 w-full accent-[#1D4E89]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-medium text-[#0B192C]">
                        <span>{t.simMath}</span>
                        <span className="font-mono font-semibold text-[#0F766E]">
                          {mathScore.toFixed(1)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="14"
                        max="20"
                        step="0.5"
                        value={mathScore}
                        onChange={(e) => setMathScore(Number(e.target.value))}
                        className="mt-1.5 w-full accent-[#0F766E]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-medium text-[#0B192C]">
                        <span>{t.simPhys}</span>
                        <span className="font-mono font-semibold text-[#B85D3B]">
                          {physScore.toFixed(1)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="14"
                        max="20"
                        step="0.5"
                        value={physScore}
                        onChange={(e) => setPhysScore(Number(e.target.value))}
                        className="mt-1.5 w-full accent-[#B85D3B]"
                      />
                    </div>
                  </div>

                  <p className="mt-4 rounded-xl bg-[#FAF7F0] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#475569]">
                    {t.simNote}
                  </p>
                </div>
<VisitorAiBox locale={locale} />

                {/* Assistant Visiteurs — Documents officiels */}
                <div className="rounded-3xl border border-[#0F766E]/25 bg-white p-6 shadow-[0_14px_34px_-16px_rgba(11,25,44,0.14)]">
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-4 py-2.5 text-sm text-[#0B192C] placeholder:text-[#64748B] focus:border-[#0F766E] focus:outline-none"
                  />
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {t.quickTopics.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setQuery(query === topic ? "" : topic)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                          query === topic
                            ? "border-[#0F766E] bg-[#0F766E] text-white"
                            : "border-[#C49A45]/35 bg-[#FAF7F0] text-[#0B192C] hover:border-[#0F766E]"
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 space-y-3">
                    {loading ? (
                      <p className="text-sm text-[#64748B]">{t.loading}</p>
                    ) : filteredDocs.length > 0 ? (
                      filteredDocs.map((doc) => (
                        <article
                          key={doc.id}
                          className="rounded-xl border border-[#0B192C]/10 bg-[#FCF9F2] p-4 transition-colors hover:border-[#0F766E]/45"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[#0B192C]">
                              {doc.title}
                            </h3>
                            <span className="rounded-md bg-[#0F766E]/12 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#0F766E]">
                              {doc.category}
                            </span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#3A475A]">
                            {doc.content}
                          </p>
                          <p className="mt-2.5 text-[10px] font-medium text-[#9A742B]">
                            {t.sourceLabel}
                          </p>
                        </article>
                      ))
                    ) : (
                      <p className="rounded-xl border border-dashed border-[#C49A45]/50 p-5 text-center text-xs text-[#475569]">
                        {t.noDocs}
                      </p>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* SECTION 3 — TABLEAU DE SÉMINAIRE : DÉFI MATHS + ARDOISE INTERACTIVE */}
          <ScrollReveal>
            <section id="defi" className="scroll-mt-24">
              <div className="relative overflow-hidden rounded-3xl border border-[#C49A45]/45 bg-gradient-to-br from-[#09182B] via-[#0D243C] to-[#0B3238] p-7 text-[#FAF7F0] shadow-[0_28px_70px_-20px_rgba(8,20,36,0.7)] sm:p-11">
                <KhatamPatternOverlay
                  color="#C49A45"
                  accentColor="#14B8A6"
                  opacity={0.07}
                  patternId="khatam-defi-bg"
                />
                <FloatingMathField tone="dark" />

                <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 border-b border-[#C49A45]/25 pb-6">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5EEAD4]">
                      {t.challengeTag}
                    </p>
                    <h2
                      style={headingFontStyle}
                      className="mt-1.5 text-3xl font-semibold tracking-tight text-[#FAF7F0]"
                    >
                      {t.challengeTitle}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-[#FAF7F0]/75">
                      {t.challengeSubtitle}
                    </p>
                  </div>
                  {challenge && (
                    <span className="rounded-full border border-[#5EEAD4]/45 bg-[#0F766E]/30 px-4 py-1 font-mono text-xs text-[#5EEAD4]">
                      {challenge.week_label}
                    </span>
                  )}
                </div>

                {loading ? (
                  <p className="relative z-10 py-8 text-sm text-[#FAF7F0]/60">
                    {t.loading}
                  </p>
                ) : challenge ? (
                  <div className="relative z-10 mt-7">
                    <h3
                      style={headingFontStyle}
                      className="text-2xl font-semibold text-[#F3D689]"
                    >
                      {locale === "ar" && challenge.title_ar
                        ? challenge.title_ar
                        : challenge.title_fr}
                    </h3>

                    <div className="mt-4 rounded-2xl border border-[#C49A45]/35 bg-[#071322]/90 px-6 py-6 text-base leading-relaxed text-[#FAF7F0] shadow-inner sm:text-lg">
                      {renderMathText(challenge.problem_latex)}
                    </div>

                    <div className="mt-6 space-y-3">
                      {hintsList.slice(0, hintsVisible).map((hint, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-[#14B8A6]/35 bg-[#0F2C3D]/85 px-4 py-3 text-sm text-[#FAF7F0]/95 shadow-sm"
                        >
                          <span className="font-mono text-xs font-semibold uppercase text-[#5EEAD4]">
                            {t.hintLabel} {idx + 1} ·{" "}
                          </span>
                          <span>{hint}</span>
                        </div>
                      ))}

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {hintsList.length > 0 && (
                          <button
                            type="button"
                            disabled={hintsVisible >= hintsList.length}
                            onClick={() =>
                              setHintsVisible((v) => Math.min(v + 1, hintsList.length))
                            }
                            className="rounded-xl border border-[#5EEAD4]/45 bg-[#0F766E]/25 px-4 py-2.5 text-xs font-semibold text-[#5EEAD4] transition-all hover:bg-[#0F766E]/45 disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            {hintsVisible >= hintsList.length
                              ? t.allHintsShown
                              : `${t.revealHint} (${hintsVisible}/${hintsList.length})`}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setShowBoard((b) => !b)}
                          className="btn-prestige-shimmer rounded-xl bg-gradient-to-r from-[#C49A45] to-[#E2BC6B] px-5 py-2.5 text-xs font-semibold text-[#0B192C] shadow-md transition-transform hover:-translate-y-0.5"
                        >
                          {showBoard ? t.closeScratchpad : t.openScratchpad}
                        </button>
                      </div>
                    </div>

                    {showBoard && (
                      <div className="mt-6 rounded-2xl border border-[#C49A45]/40 bg-[#06101C] p-4 shadow-xl">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs text-[#FAF7F0]/70">{t.scratchpadHint}</p>
                          <div className="flex items-center gap-2">
                            {(["#FAF7F0", "#F3D689", "#5EEAD4", "#FDBA74"] as const).map(
                              (color) => (
                                <button
                                  key={color}
                                  type="button"
                                  onClick={() => setPenColor(color)}
                                  aria-label={color}
                                  className={`h-5 w-5 rounded-full border transition-transform ${
                                    penColor === color
                                      ? "scale-125 border-white ring-2 ring-[#C49A45]"
                                      : "border-white/30"
                                  }`}
                                  style={{ backgroundColor: color }}
                                />
                              )
                            )}
                            <button
                              type="button"
                              onClick={clearScratchpad}
                              className="rounded-md border border-[#C49A45]/40 px-2.5 py-1 text-[11px] text-[#F3D689] hover:bg-[#132844]"
                            >
                              {t.clearBoard}
                            </button>
                          </div>
                        </div>

                        <canvas
                          ref={canvasRef}
                          width={900}
                          height={280}
                          onPointerDown={handlePointerDown}
                          onPointerMove={handlePointerMove}
                          onPointerUp={handlePointerUp}
                          onPointerLeave={handlePointerUp}
                          className="h-56 w-full cursor-crosshair touch-none rounded-xl border border-[#14B8A6]/25 bg-[#0A1A2F]"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="relative z-10 py-8 text-sm text-[#FAF7F0]/70">
                    {t.noChallenge}
                  </p>
                )}
              </div>
            </section>
          </ScrollReveal>

          {/* SECTION 4 — PALMARÈS & ACTUALITÉS */}
          <section id="actualites" className="scroll-mt-24">
            <ScrollReveal className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A742B]">
                {t.newsTag}
              </p>
              <h2
                style={headingFontStyle}
                className="mt-2 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl"
              >
                {t.newsTitle}
              </h2>
            </ScrollReveal>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <ScrollReveal>
                <article className="relative h-full overflow-hidden rounded-3xl border border-[#C49A45]/45 bg-gradient-to-br from-[#0B192C] via-[#132C4A] to-[#0F4C4A] p-7 text-[#FAF7F0] shadow-[0_20px_45px_-18px_rgba(11,25,44,0.5)]">
                  <KhatamPatternOverlay
                    color="#C49A45"
                    accentColor="#14B8A6"
                    opacity={0.08}
                    patternId="khatam-trophy"
                  />
                  <div className="relative z-10">
                    <span className="inline-block rounded-full border border-[#F3D689]/55 bg-[#C49A45]/20 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#F3D689]">
                      ★ {t.trophyBadge}
                    </span>
                    <h3
                      style={headingFontStyle}
                      className="mt-4 text-2xl font-semibold leading-snug text-[#FAF7F0]"
                    >
                      {t.trophyTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#FAF7F0]/80">
                      {t.trophyDesc}
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {loading ? (
                <p className="text-sm text-[#64748B]">{t.loading}</p>
              ) : announcements.length > 0 ? (
                announcements.map((item, idx) => (
                  <ScrollReveal key={item.id} delay={(idx + 1) * 90}>
                    <article className="h-full rounded-3xl border border-[#C49A45]/25 bg-white p-7 shadow-[0_14px_34px_-16px_rgba(11,25,44,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/55 hover:shadow-[0_22px_45px_-18px_rgba(11,25,44,0.22)]">
                      <div className="flex items-center justify-between gap-3 text-xs text-[#64748B]">
                        <span className="rounded-md bg-[#B85D3B]/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-[#B85D3B]">
                          {item.category}
                        </span>
                        <time dateTime={item.created_at}>
                          {new Date(item.created_at).toLocaleDateString(
                            locale === "ar" ? "ar-DZ" : "fr-FR",
                            { day: "numeric", month: "long", year: "numeric" }
                          )}
                        </time>
                      </div>
                      <h3
                        style={headingFontStyle}
                        className="mt-4 text-2xl font-semibold leading-snug text-[#0B192C]"
                      >
                        {locale === "ar" && item.title_ar ? item.title_ar : item.title_fr}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#3A475A]">
                        {locale === "ar" && item.content_ar
                          ? item.content_ar
                          : item.content_fr}
                      </p>
                    </article>
                  </ScrollReveal>
                ))
              ) : (
                <p className="text-sm text-[#475569]">{t.noNews}</p>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Footer institutionnel */}
      <footer className="relative overflow-hidden border-t border-[#C49A45]/35 bg-[#0B192C] text-[#FAF7F0]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-6 py-10 text-xs text-[#FAF7F0]/75 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <LyceeEmblem className="h-9 w-9 shrink-0" />
            <div>
              <p className="font-semibold text-[#FAF7F0]">
                {t.brand} — {t.subBrand}
              </p>
              <p className="mt-1">{t.footerNote}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowEasterEgg(true)}
              title="φ"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#5EEAD4]/50 bg-[#0F766E]/20 font-serif text-base italic text-[#5EEAD4] transition-all hover:scale-110 hover:bg-[#5EEAD4] hover:text-[#0B192C]"
            >
              φ
            </button>
            <Link
              href={isLoggedIn ? "/portal" : "/login"}
              className="font-semibold text-[#F3D689] underline underline-offset-4 hover:text-white"
            >
              {isLoggedIn ? t.portal : t.login}
            </Link>
          </div>
        </div>
      </footer>

      {/* Panneau secret φ */}
      {showEasterEgg && (
        <div
          onClick={() => setShowEasterEgg(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111F]/80 p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[#C49A45]/50 bg-gradient-to-br from-[#0B192C] to-[#0D2E35] p-7 text-[#FAF7F0] shadow-2xl"
          >
            <p className="font-mono text-xs text-[#5EEAD4]">
              φ = (1 + √5) / 2 ≈ 1.6180339887…
            </p>
            <h3
              style={headingFontStyle}
              className="mt-2 text-2xl font-semibold text-[#F3D689]"
            >
              {t.easterTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF7F0]/85">
              {t.easterDesc}
            </p>
            <button
              type="button"
              onClick={() => setShowEasterEgg(false)}
              className="mt-6 rounded-xl bg-[#C49A45] px-4 py-2 text-xs font-semibold text-[#0B192C] hover:bg-[#E0B862]"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
      <FloatingVisitorAi locale={locale} />
    </div>
  );
}
