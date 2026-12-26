"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  AhmedBeyArchCrown,
  BeyArcadeDivider,
  ConstantineCatenaryCanvas,
  KhatamPatternOverlay,
  LyceeEmblem,
  RegionalRayonnementMap,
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

const COPY = {
  fr: {
    brand: "Lycée Régional des Mathématiques",
    subBrand: "Sadek Hamani · Constantine",
    navHistory: "Histoire",
    navAdmissions: "Admissions",
    navChallenge: "Défi Maths",
    navNews: "Actualités",
    login: "Espace Membre",
    portal: "Mon Espace",
    historyMenuIntro: "Parcours immersif en 4 actes",
    historyChapters: [
      {
        num: "I",
        slug: "mathematiques",
        title: "Histoire des Mathématiques",
        subtitle: "De la géométrie antique aux théorèmes contemporains",
        excerpt:
          "Suivez au défilement comment l’humanité a bâti le langage le plus rigoureux pour décrire le monde.",
      },
      {
        num: "II",
        slug: "constantine",
        title: "Constantine, cité du savoir",
        subtitle: "Ibn al-Qunfudh, foyers savants et géométrie des ponts",
        excerpt:
          "De l’astronomie médiévale aux câbles suspendus du Rhumel, une ville façonnée par l’esprit scientifique.",
      },
      {
        num: "III",
        slug: "sadek-hamani",
        title: "Sadek Hamani",
        subtitle: "Figure éducative d’El Tarbiya wa El Taâlim",
        excerpt:
          "Portrait animé d’un bâtisseur d’éducation constantinois dont le nom incarne la rigueur et la transmission.",
      },
      {
        num: "IV",
        slug: "lycee",
        title: "L’Histoire du Lycée",
        subtitle: "Inauguré le 3 octobre 2024 à Cité Daksi Abdeslam",
        excerpt:
          "Naissance du pôle régional de l’Est et du Sud-Est, premiers trophées et promesse d’une nouvelle génération.",
      },
    ],
    eyebrow: "Pôle Régional d’Excellence · Est & Sud-Est",
    heroTitle: "Là où l’héritage savant de Constantine rencontre la rigueur mathématique.",
    heroSubtitle:
      "Inauguré en octobre 2024 à la Cité Daksi Abdeslam, le Lycée Régional des Mathématiques Sadek Hamani rassemble les jeunes talents scientifiques de l’Est et du Sud-Est algérien.",
    ctaHistory: "Explorer les 4 actes d’Histoire",
    ctaAdmissions: "Admissions & Internat",
    stats: [
      { value: "Oct. 2024", label: "Inauguration officielle" },
      { value: "Est & Sud-Est", label: "Vocation régionale" },
      { value: "1re place", label: "Concours inter-lycées (Wilaya)" },
      { value: "Internat", label: "Études encadrées & clubs" },
    ],
    historySectionTag: "Parcours Scrollytelling",
    historySectionTitle: "Quatre piliers pour comprendre notre âme",
    historySectionDesc:
      "Parce qu’un pôle d’excellence n’est jamais sans mémoire, chaque chapitre déroule son histoire en mouvement au fil de votre lecture.",
    openChapter: "Ouvrir l’acte",
    admissionsTag: "Accès & Orientation",
    admissionsTitle: "Rejoindre le lycée depuis l’Est et le Sud-Est",
    admissionsSubtitle:
      "L’admission repose sur l’excellence au BEM et le classement par moyenne pondérée. Testez le principe ci-dessous et consultez les documents officiels.",
    simTitle: "Simulateur pédagogique de moyenne pondérée",
    simNote:
      "Outil indicatif à but pédagogique uniquement : seul le barème annuel officiel du Ministère de l’Éducation nationale fait foi.",
    simBem: "Moyenne générale du BEM",
    simMath: "Note de Mathématiques",
    simPhys: "Note de Sciences Physiques",
    simResultLabel: "Indice estimatif",
    searchPlaceholder: "Rechercher : BEM, internat, admission...",
    quickTopics: ["Admission", "Internat", "BEM"],
    sourceLabel: "Document officiel publié par l’administration",
    noDocs: "Aucun document trouvé pour ce mot-clé.",
    challengeTag: "Tableau de Séminaire",
    challengeTitle: "Défi Maths de la semaine",
    challengeSubtitle:
      "Cherchez sur papier ou ouvrez l’ardoise interactive ci-dessous. Débloquez les indices un à un sans jamais brûler la démonstration.",
    revealHint: "Dévoiler l’indice suivant",
    allHintsShown: "Tous les indices sont dévoilés",
    hintLabel: "Indice",
    openScratchpad: "Ouvrir le brouillon interactif",
    closeScratchpad: "Masquer le brouillon",
    clearBoard: "Effacer l’ardoise",
    scratchpadHint: "Tracez vos schémas ou calculs à la souris ou au doigt (reste 100 % sur votre appareil).",
    noChallenge: "Le prochain problème de la semaine arrive très bientôt.",
    newsTag: "Palmarès & Vie du Lycée",
    newsTitle: "Distinctions & annonces officielles",
    trophyBadge: "Distinction Wilaya",
    trophyTitle: "1re place — Finale de wilaya du concours inter-lycées",
    trophyDesc:
      "Les élèves du Lycée Régional des Mathématiques Sadek Hamani se sont illustrés lors de la finale de wilaya de Constantine, confirmant la dynamique d’excellence de la jeune promotion.",
    noNews: "Aucune annonce publique supplémentaire pour le moment.",
    footerNote:
      "Cité Daksi Abdeslam, Constantine — Plateforme institutionnelle sécurisée (aucune donnée d’élève exposée sur l’espace public).",
    easterTitle: "Architecture & Géométrie du site",
    easterDesc:
      "Les courbes de cette page associent trois signatures mathématiques liées à Constantine : la chaînette y = a·cosh(x/a) des câbles des ponts suspendus, les arcs polylobés du Palais d’Ahmed Bey, et le pavage octogonal Khatam à symétrie diédrale D₈.",
    close: "Fermer",
    loading: "Synchronisation...",
  },
  ar: {
    brand: "الثانوية الجهوية للرياضيات",
    subBrand: "الصادق حماني · قسنطينة",
    navHistory: "التاريخ",
    navAdmissions: "القبول",
    navChallenge: "تحدي الرياضيات",
    navNews: "المستجدات",
    login: "فضاء الأعضاء",
    portal: "فضائي الخاص",
    historyMenuIntro: "رحلة تفاعلية في 4 محطات",
    historyChapters: [
      {
        num: "I",
        slug: "mathematiques",
        title: "تاريخ الرياضيات",
        subtitle: "من الهندسة القديمة إلى المبرهنات المعاصرة",
        excerpt:
          "اكتشف عبر التمرير كيف صاغ الإنسان أدق لغة كونية لفهم الظواهر والبرهان.",
      },
      {
        num: "II",
        slug: "constantine",
        title: "قسنطينة، مدينة العلم",
        subtitle: "ابن القنفذ، الحواضر العلمية وهندسة الجسور",
        excerpt:
          "من الفلك والحساب في العصر الوسيط إلى معادلة الجسور المعلقة فوق الرمال.",
      },
      {
        num: "III",
        slug: "sadek-hamani",
        title: "الصادق حماني",
        subtitle: "أحد أعلام مدرسة التربية والتعليم بقسنطينة",
        excerpt:
          "قصة تفاعلية لشخصية تربوية قسنطينية جسدت قيم الصرامة العلمية ونقل المعرفة.",
      },
      {
        num: "IV",
        slug: "lycee",
        title: "تاريخ الثانوية",
        subtitle: "دُشّنت في 3 أكتوبر 2024 بحي الدقسي عبد السلام",
        excerpt:
          "نشأة القطب الجهوي للشرق والجنوب الشرقي، أولى التتويجات ومستقبل جيل جديد.",
      },
    ],
    eyebrow: "قطب امتياز جهوي · الشرق والجنوب الشرقي",
    heroTitle: "حيث يلتقي الإرث العلمي لقسنطينة بصرامة الرياضيات.",
    heroSubtitle:
      "دُشّنت الثانوية الجهوية للرياضيات الصادق حماني في أكتوبر 2024 بحي الدقسي عبد السلام، لتجمع نخب التلاميذ في العلوم والرياضيات من ولايات الشرق والجنوب الشرقي.",
    ctaHistory: "استكشف فصول التاريخ الأربعة",
    ctaAdmissions: "القبول والنظام الداخلي",
    stats: [
      { value: "أكتوبر 2024", label: "التدشين الرسمي" },
      { value: "الشرق والجنوب", label: "إشعاع جهوي واسع" },
      { value: "المرتبة الأولى", label: "نهائي مسابقة ما بين الثانويات" },
      { value: "النظام الداخلي", label: "مذاكرة مؤطرة ونوادٍ علمية" },
    ],
    historySectionTag: "رحلة تفاعلية عبر التمرير",
    historySectionTitle: "أربع ركائز تحكي روح المؤسسة",
    historySectionDesc:
      "لأن التميز يستند دائماً إلى الذاكرة، يروي كل فصل قصته بحركة متدرجة مع كل تمرير على الصفحة.",
    openChapter: "افتح الفصل",
    admissionsTag: "القبول والتوجيه",
    admissionsTitle: "الالتحاق بالثانوية من ولايات الشرق والجنوب الشرقي",
    admissionsSubtitle:
      "يتم الانتقاء بناءً على التفوق في شهادة التعليم المتوسط والترتيب حسب المعدل الموزون. جرّب المحاكي التربوي واطّلع على الوثائق الرسمية.",
    simTitle: "محاكي تربوي لمبدأ المعدل الموزون",
    simNote:
      "أداة توضيحية فقط: يظل المقياس الرسمي السنوي الصادر عن وزارة التربية الوطنية هو المرجع الوحيد.",
    simBem: "معدل شهادة التعليم المتوسط",
    simMath: "علامة الرياضيات",
    simPhys: "علامة العلوم الفيزيائية",
    simResultLabel: "المؤشر التقديري",
    searchPlaceholder: "ابحث: القبول، النظام الداخلي، BEM...",
    quickTopics: ["Admission", "Internat", "BEM"],
    sourceLabel: "وثيقة رسمية صادرة عن الإدارة",
    noDocs: "لا توجد وثيقة مطابقة حالياً.",
    challengeTag: "سبورة السيمينار",
    challengeTitle: "تحدي الرياضيات الأسبوعي",
    challengeSubtitle:
      "حاول أولاً على الورق أو افتح اللوحة التفاعلية بالأسفل، ثم اكشف التلميحات تدريجياً للحفاظ على متعة البرهان.",
    revealHint: "إظهار التلميح التالي",
    allHintsShown: "تم عرض جميع التلميحات",
    hintLabel: "تلميح",
    openScratchpad: "فتح لوحة المسودة التفاعلية",
    closeScratchpad: "إخفاء المسودة",
    clearBoard: "مسح اللوحة",
    scratchpadHint: "ارسم أشكالك الهندسية أو حساباتك مباشرة (يبقى محلياً على جهازك فقط).",
    noChallenge: "سيتم نشر تحدي الأسبوع الجديد قريباً.",
    newsTag: "التتويجات وحياة الثانوية",
    newsTitle: "الإنجازات والإعلانات الرسمية",
    trophyBadge: "تتويج ولائي",
    trophyTitle: "المرتبة الأولى — نهائي مسابقة ما بين الثانويات بقسنطينة",
    trophyDesc:
      "تألق تلاميذ الثانوية الجهوية للرياضيات الصادق حماني بانتزاع المرتبة الأولى ولائياً، تأكيداً لمستوى التميز العلمي للدفعات الأولى.",
    noNews: "لا توجد إعلانات عمومية إضافية حالياً.",
    footerNote:
      "حي الدقسي عبد السلام، قسنطينة — منصة مؤسساتية آمنة لا تعرض أي بيانات شخصية للتلاميذ في الفضاء العمومي.",
    easterTitle: "الهندسة الرياضية للموقع",
    easterDesc:
      "تجمع خطوط هذه المنصة بين ثلاث بصمات هندسية مرتبطة بقسنطينة: منحنى السلسلة y = a·cosh(x/a) للجسور المعلقة، الأقواس المفصصة لقصر أحمد باي، وزخرفة النجمة الثمانية ذات التناظر D₈.",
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
        <span key={i} className="px-0.5 font-serif italic text-[#E6C57A]">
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

  // Navigation menu Histoire
  const [historyOpen, setHistoryOpen] = useState(false);

  // Défi Maths & Brouillon Canvas
  const [hintsVisible, setHintsVisible] = useState(0);
  const [showBoard, setShowBoard] = useState(false);
  const [penColor, setPenColor] = useState<"#F7F4EC" | "#E6C57A" | "#5EEAD4">("#F7F4EC");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  // Simulateur pédagogique & recherche documents
  const [bemAvg, setBemAvg] = useState(17.5);
  const [mathScore, setMathScore] = useState(19.0);
  const [physScore, setPhysScore] = useState(18.0);
  const [query, setQuery] = useState("");

  // Clin d'œil géométrique φ
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const t = COPY[locale];
  const isRtl = locale === "ar";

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

  // Calcul pédagogique indicatif (moyenne pondérée illustrative)
  const weightedIndex = ((bemAvg * 2 + mathScore * 2 + physScore) / 5).toFixed(2);

  // Gestion du brouillon interactif (Pointer Events = souris + tactile)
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
    ctx.lineWidth = 2.2;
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
      className="min-h-screen bg-[#F7F4EC] text-[#0B192C] selection:bg-[#0B192C] selection:text-[#F7F4EC]"
    >
      {/* Barre de navigation prestige */}
      <header className="sticky top-0 z-50 border-b border-[#C49A45]/25 bg-[#0B192C]/95 text-[#F7F4EC] backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 py-3">
          <Link href="/" className="flex items-center gap-3">
            <LyceeEmblem className="h-9 w-9 shrink-0" />
            <div className="leading-tight">
              <p
                style={headingFontStyle}
                className="text-base font-semibold tracking-wide text-[#F7F4EC] sm:text-lg"
              >
                {t.brand}
              </p>
              <p className="text-[11px] tracking-wide text-[#E6C57A]/85">
                {t.subBrand}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[#F7F4EC]/80 md:flex">
            {/* Menu déroulant Histoire (4 piliers) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setHistoryOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 py-2 transition-colors hover:text-[#E6C57A]"
              >
                <span>{t.navHistory}</span>
                <span className="text-[10px] text-[#C49A45]">▾</span>
              </button>

              {historyOpen && (
                <div
                  onMouseLeave={() => setHistoryOpen(false)}
                  className={`absolute top-full mt-2 w-80 rounded-xl border border-[#C49A45]/35 bg-[#0B192C] p-3 shadow-2xl ${
                    isRtl ? "right-0" : "left-0"
                  }`}
                >
                  <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C49A45]">
                    {t.historyMenuIntro}
                  </p>
                  <div className="space-y-1">
                    {t.historyChapters.map((ch) => (
                      <Link
                        key={ch.slug}
                        href={`/histoire#${ch.slug}`}
                        onClick={() => setHistoryOpen(false)}
                        className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-[#142844]"
                      >
                        <span
                          style={headingFontStyle}
                          className="mt-0.5 w-6 shrink-0 text-sm font-semibold text-[#C49A45]"
                        >
                          {ch.num}.
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-[#F7F4EC]">
                            {ch.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#F7F4EC]/60">
                            {ch.subtitle}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="#admissions" className="transition-colors hover:text-[#E6C57A]">
              {t.navAdmissions}
            </a>
            <a href="#defi" className="transition-colors hover:text-[#E6C57A]">
              {t.navChallenge}
            </a>
            <a href="#actualites" className="transition-colors hover:text-[#E6C57A]">
              {t.navNews}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLocale(locale === "fr" ? "ar" : "fr")}
              className="rounded-lg border border-[#C49A45]/40 bg-[#122640] px-3 py-1.5 text-xs font-medium text-[#E6C57A] transition-colors hover:border-[#E6C57A] hover:bg-[#193252]"
            >
              {locale === "fr" ? "العربية" : "FR"}
            </button>
            <Link
              href={isLoggedIn ? "/portal" : "/login"}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C49A45] px-3.5 py-1.5 text-xs font-semibold text-[#0B192C] transition-colors hover:bg-[#D6AE5A]"
            >
              <span>{isLoggedIn ? t.portal : t.login}</span>
              <span aria-hidden="true">{isRtl ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO PRESTIGE — Bleu Nuit Constantinois, Chaînette & Arches du Palais */}
      <section className="relative overflow-hidden bg-[#0B192C] text-[#F7F4EC]">
        <KhatamPatternOverlay color="#C49A45" opacity={0.05} />

        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pb-22 sm:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Texte éditorial */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C49A45]/40 bg-[#122640]/80 px-3.5 py-1 text-xs font-medium text-[#E6C57A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C49A45]" />
                <span>{t.eyebrow}</span>
              </div>

              <h1
                style={headingFontStyle}
                className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-[#F7F4EC] sm:text-5xl lg:text-[3.4rem]"
              >
                {t.heroTitle}
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#F7F4EC]/75 sm:text-base">
                {t.heroSubtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#histoire"
                  className="inline-flex items-center justify-center rounded-lg bg-[#C49A45] px-5 py-3 text-sm font-semibold text-[#0B192C] transition-colors hover:bg-[#D8B262]"
                >
                  {t.ctaHistory}
                </a>
                <a
                  href="#admissions"
                  className="inline-flex items-center justify-center rounded-lg border border-[#C49A45]/45 bg-transparent px-5 py-3 text-sm font-medium text-[#F7F4EC] transition-colors hover:border-[#E6C57A] hover:bg-[#132844]"
                >
                  {t.ctaAdmissions}
                </a>
              </div>
            </div>

            {/* Blueprint interactif : Pont suspendu + Arches */}
            <div className="lg:col-span-6">
              <ConstantineCatenaryCanvas />
            </div>
          </div>

          {/* 4 repères institutionnels */}
          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[#C49A45]/20 pt-8 sm:grid-cols-4">
            {t.stats.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#C49A45]/20 bg-[#10223A]/70 px-4 py-4"
              >
                <p
                  style={headingFontStyle}
                  className="text-xl font-semibold text-[#E6C57A] sm:text-2xl"
                >
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-[#F7F4EC]/70">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Frise d'arches polylobées en transition vers l'ivoire */}
        <BeyArcadeDivider stroke="#C49A45" />
      </section>

      <main className="mx-auto max-w-6xl space-y-24 px-6 py-20">
        {/* SECTION 1 — LES 4 PILIERS D'HISTOIRE EN ARCS DU PALAIS D'AHMED BEY */}
        <section id="histoire" className="scroll-mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A742B]">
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
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.historyChapters.map((chapter) => (
              <Link
                key={chapter.slug}
                href={`/histoire#${chapter.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C49A45]/30 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C49A45] hover:shadow-md"
              >
                <div>
                  {/* Couronne en arc polylobé inspiré du Palais d'Ahmed Bey */}
                  <div className="bg-[#0B192C] px-3 pt-4">
                    <AhmedBeyArchCrown stroke="#C49A45" className="h-14 w-full" />
                  </div>

                  <div className="p-6">
                    <span
                      style={headingFontStyle}
                      className="text-2xl font-semibold text-[#C49A45]"
                    >
                      {chapter.num}
                    </span>
                    <h3
                      style={headingFontStyle}
                      className="mt-2 text-xl font-semibold leading-snug text-[#0B192C] group-hover:text-[#16345B]"
                    >
                      {chapter.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#9A742B]">
                      {chapter.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                      {chapter.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#0B192C]/8 px-6 py-3.5 text-xs font-semibold text-[#0B192C]">
                  <span>{t.openChapter}</span>
                  <span className="text-[#C49A45] transition-transform group-hover:translate-x-1">
                    {isRtl ? "←" : "→"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* SECTION 2 — RAYONNEMENT RÉGIONAL, SIMULATEUR & DOCUMENTS OFFICIELS */}
        <section id="admissions" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A742B]">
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
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Colonne gauche : Carte Est & Sud-Est + Simulateur pédagogique */}
            <div className="space-y-6 lg:col-span-6">
              <RegionalRayonnementMap isRtl={isRtl} />

              <div className="rounded-2xl border border-[#C49A45]/30 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4 border-b border-[#0B192C]/10 pb-4">
                  <h3
                    style={headingFontStyle}
                    className="text-xl font-semibold text-[#0B192C]"
                  >
                    {t.simTitle}
                  </h3>
                  <div className="rounded-lg bg-[#0B192C] px-3 py-1.5 text-center">
                    <p className="text-[10px] uppercase tracking-wider text-[#E6C57A]">
                      {t.simResultLabel}
                    </p>
                    <p className="font-mono text-base font-bold text-[#F7F4EC]">
                      {weightedIndex}/20
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-xs">
                  <div>
                    <div className="flex justify-between font-medium text-[#0B192C]">
                      <span>{t.simBem}</span>
                      <span className="font-mono text-[#9A742B]">{bemAvg.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min="14"
                      max="20"
                      step="0.25"
                      value={bemAvg}
                      onChange={(e) => setBemAvg(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#0B192C]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium text-[#0B192C]">
                      <span>{t.simMath}</span>
                      <span className="font-mono text-[#9A742B]">{mathScore.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min="14"
                      max="20"
                      step="0.5"
                      value={mathScore}
                      onChange={(e) => setMathScore(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#0B192C]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium text-[#0B192C]">
                      <span>{t.simPhys}</span>
                      <span className="font-mono text-[#9A742B]">{physScore.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min="14"
                      max="20"
                      step="0.5"
                      value={physScore}
                      onChange={(e) => setPhysScore(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#0B192C]"
                    />
                  </div>
                </div>

                <p className="mt-4 rounded-lg bg-[#F7F4EC] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#475569]">
                  {t.simNote}
                </p>
              </div>
            </div>

            {/* Colonne droite : Assistant Visiteurs & Documents officiels Supabase */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#C49A45]/30 bg-white p-6 shadow-sm lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full rounded-xl border border-[#0B192C]/15 bg-[#F7F4EC] px-4 py-2.5 text-sm text-[#0B192C] placeholder:text-[#64748B] focus:border-[#C49A45] focus:outline-none"
                  />
                  <div className="flex flex-wrap gap-2 pt-1">
                    {t.quickTopics.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setQuery(query === topic ? "" : topic)}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                          query === topic
                            ? "border-[#0B192C] bg-[#0B192C] text-[#F7F4EC]"
                            : "border-[#C49A45]/35 bg-[#F7F4EC] text-[#0B192C] hover:border-[#C49A45]"
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {loading ? (
                    <p className="text-sm text-[#64748B]">{t.loading}</p>
                  ) : filteredDocs.length > 0 ? (
                    filteredDocs.map((doc) => (
                      <article
                        key={doc.id}
                        className="rounded-xl border border-[#0B192C]/10 bg-[#FBF9F4] p-5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#0B192C]">
                            {doc.title}
                          </h3>
                          <span className="rounded-md bg-[#0B192C]/8 px-2 py-0.5 font-mono text-[10px] uppercase text-[#0B192C]">
                            {doc.category}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#3A475A] sm:text-sm">
                          {doc.content}
                        </p>
                        <p className="mt-3 text-[11px] text-[#9A742B]">
                          {t.sourceLabel}
                        </p>
                      </article>
                    ))
                  ) : (
                    <p className="rounded-xl border border-dashed border-[#C49A45]/50 p-6 text-center text-sm text-[#475569]">
                      {t.noDocs}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — TABLEAU DE SÉMINAIRE : DÉFI MATHS + BROUILLON INTERACTIF */}
        <section id="defi" className="scroll-mt-24">
          <div className="relative overflow-hidden rounded-3xl border border-[#C49A45]/40 bg-[#0B192C] p-7 text-[#F7F4EC] shadow-xl sm:p-11">
            <KhatamPatternOverlay color="#C49A45" opacity={0.05} />

            <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 border-b border-[#C49A45]/25 pb-6">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6C57A]">
                  {t.challengeTag}
                </p>
                <h2
                  style={headingFontStyle}
                  className="mt-1.5 text-3xl font-semibold tracking-tight text-[#F7F4EC]"
                >
                  {t.challengeTitle}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#F7F4EC]/75">
                  {t.challengeSubtitle}
                </p>
              </div>
              {challenge && (
                <span className="rounded-full border border-[#C49A45]/50 bg-[#C49A45]/15 px-3.5 py-1 font-mono text-xs text-[#E6C57A]">
                  {challenge.week_label}
                </span>
              )}
            </div>

            {loading ? (
              <p className="relative z-10 py-8 text-sm text-[#F7F4EC]/60">{t.loading}</p>
            ) : challenge ? (
              <div className="relative z-10 mt-7">
                <h3
                  style={headingFontStyle}
                  className="text-xl font-semibold text-[#E6C57A]"
                >
                  {locale === "ar" && challenge.title_ar
                    ? challenge.title_ar
                    : challenge.title_fr}
                </h3>

                <div className="mt-4 rounded-2xl border border-[#C49A45]/30 bg-[#081322]/90 px-6 py-6 text-base leading-relaxed text-[#F7F4EC] sm:text-lg">
                  {renderMathText(challenge.problem_latex)}
                </div>

                {/* Indices progressifs + bouton brouillon */}
                <div className="mt-6 space-y-3">
                  {hintsList.slice(0, hintsVisible).map((hint, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#C49A45]/25 bg-[#122640]/85 px-4 py-3 text-sm text-[#F7F4EC]/90"
                    >
                      <span className="font-mono text-xs font-semibold uppercase text-[#E6C57A]">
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
                        className="rounded-lg border border-[#C49A45]/50 bg-[#132844] px-4 py-2 text-xs font-medium text-[#E6C57A] transition-colors hover:bg-[#1C375B] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        {hintsVisible >= hintsList.length
                          ? t.allHintsShown
                          : `${t.revealHint} (${hintsVisible}/${hintsList.length})`}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowBoard((b) => !b)}
                      className="rounded-lg bg-[#C49A45] px-4 py-2 text-xs font-semibold text-[#0B192C] transition-colors hover:bg-[#D8B262]"
                    >
                      {showBoard ? t.closeScratchpad : t.openScratchpad}
                    </button>
                  </div>
                </div>

                {/* Ardoise interactive de brouillon */}
                {showBoard && (
                  <div className="mt-6 rounded-2xl border border-[#C49A45]/35 bg-[#07111F] p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-[#F7F4EC]/65">{t.scratchpadHint}</p>
                      <div className="flex items-center gap-2">
                        {(["#F7F4EC", "#E6C57A", "#5EEAD4"] as const).map((color) => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => setPenColor(color)}
                            aria-label={color}
                            className={`h-5 w-5 rounded-full border ${
                              penColor === color
                                ? "scale-110 border-white ring-2 ring-[#C49A45]"
                                : "border-white/30"
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                        <button
                          type="button"
                          onClick={clearScratchpad}
                          className="rounded-md border border-[#C49A45]/35 px-2.5 py-1 text-[11px] text-[#E6C57A] hover:bg-[#132844]"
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
                      className="h-56 w-full cursor-crosshair touch-none rounded-xl border border-[#C49A45]/20 bg-[#0B192C]"
                    />
                  </div>
                )}
              </div>
            ) : (
              <p className="relative z-10 py-8 text-sm text-[#F7F4EC]/70">
                {t.noChallenge}
              </p>
            )}
          </div>
        </section>

        {/* SECTION 4 — PALMARÈS & ACTUALITÉS OFFICIELLES */}
        <section id="actualites" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A742B]">
              {t.newsTag}
            </p>
            <h2
              style={headingFontStyle}
              className="mt-2 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl"
            >
              {t.newsTitle}
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {/* Carte Palmarès fixe */}
            <article className="relative overflow-hidden rounded-2xl border border-[#C49A45]/45 bg-[#0B192C] p-7 text-[#F7F4EC]">
              <KhatamPatternOverlay color="#C49A45" opacity={0.07} />
              <div className="relative z-10">
                <span className="inline-block rounded-full border border-[#C49A45]/50 bg-[#C49A45]/15 px-3 py-0.5 font-mono text-[11px] text-[#E6C57A]">
                  {t.trophyBadge}
                </span>
                <h3
                  style={headingFontStyle}
                  className="mt-4 text-2xl font-semibold leading-snug text-[#F7F4EC]"
                >
                  {t.trophyTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F4EC]/75">
                  {t.trophyDesc}
                </p>
              </div>
            </article>

            {/* Actualités dynamiques Supabase */}
            {loading ? (
              <p className="text-sm text-[#64748B]">{t.loading}</p>
            ) : announcements.length > 0 ? (
              announcements.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#C49A45]/25 bg-white p-7 shadow-sm transition-colors hover:border-[#C49A45]"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-[#64748B]">
                    <span className="rounded-md bg-[#F7F4EC] px-2.5 py-0.5 font-mono text-[11px] uppercase text-[#9A742B]">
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
              ))
            ) : (
              <p className="text-sm text-[#475569]">{t.noNews}</p>
            )}
          </div>
        </section>
      </main>

      {/* Pied de page avec frise & clin d'œil mathématique φ */}
      <footer className="border-t border-[#C49A45]/30 bg-[#0B192C] text-[#F7F4EC]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-6 py-10 text-xs text-[#F7F4EC]/70 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <LyceeEmblem className="h-8 w-8 shrink-0" />
            <div>
              <p className="font-semibold text-[#F7F4EC]">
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
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C49A45]/45 font-serif text-sm italic text-[#E6C57A] transition-colors hover:bg-[#C49A45] hover:text-[#0B192C]"
            >
              φ
            </button>
            <Link
              href={isLoggedIn ? "/portal" : "/login"}
              className="font-semibold text-[#E6C57A] underline underline-offset-4 hover:text-white"
            >
              {isLoggedIn ? t.portal : t.login}
            </Link>
          </div>
        </div>
      </footer>

      {/* Panneau secret φ (signature mathématique & architecturale) */}
      {showEasterEgg && (
        <div
          onClick={() => setShowEasterEgg(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111F]/80 p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#C49A45]/50 bg-[#0B192C] p-7 text-[#F7F4EC] shadow-2xl"
          >
            <p className="font-mono text-xs text-[#E6C57A]">
              φ = (1 + √5) / 2 ≈ 1.6180339887…
            </p>
            <h3
              style={headingFontStyle}
              className="mt-2 text-2xl font-semibold text-[#F7F4EC]"
            >
              {t.easterTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F7F4EC]/80">
              {t.easterDesc}
            </p>
            <button
              type="button"
              onClick={() => setShowEasterEgg(false)}
              className="mt-6 rounded-lg bg-[#C49A45] px-4 py-2 text-xs font-semibold text-[#0B192C] hover:bg-[#D8B262]"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
