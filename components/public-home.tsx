"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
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
import FloatingVisitorAi from "@/components/floating-visitor-ai";
import {
  FACEBOOK_PAGE_URL,
  LYCEE_CLUBS,
  type Locale,
} from "@/lib/site-config";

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
  ar: {
    brand: "الثانوية الجهوية للرياضيات",
    subBrand: "الصادق حماني · قسنطينة",
    navHistory: "التاريخ",
    navAdmissions: "القبول والخريطة",
    navClubs: "النوادي",
    navChallenge: "تحدي الرياضيات",
    navNews: "المستجدات",
    login: "فضاء الأعضاء",
    portal: "فضائي الخاص",
    historyMenuIntro: "رحلة تفاعلية عبر التمرير في 4 محطات",
    historyChapters: [
      {
        num: "I",
        slug: "mathematiques",
        title: "تاريخ الرياضيات",
        subtitle: "من الهندسة القديمة إلى المبرهنات المعاصرة",
        excerpt: "اكتشف بحركة متدرجة كيف صاغ الإنسان أدق لغة كونية لفهم العالم.",
      },
      {
        num: "II",
        slug: "constantine",
        title: "قسنطينة، مدينة العلم",
        subtitle: "ابن القنفذ، الحواضر العلمية والجسور المعلقة",
        excerpt: "من الفلك والحساب في العصر الوسيط إلى معادلة الجسور فوق وادي الرمال.",
      },
      {
        num: "III",
        slug: "sadek-hamani",
        title: "الصادق حماني",
        subtitle: "أحد أعلام مدرسة التربية والتعليم بقسنطينة",
        excerpt: "قصة تفاعلية لشخصية تربوية قسنطينية جسدت قيم الصرامة العلمية.",
      },
      {
        num: "IV",
        slug: "lycee",
        title: "تاريخ الثانوية",
        subtitle: "دُشّنت في 3 أكتوبر 2024 بحي الدقسي عبد السلام",
        excerpt: "نشأة القطب الجهوي للشرق والجنوب الشرقي وأولى التتويجات الولائية.",
      },
    ],
    eyebrow: "قطب امتياز جهوي · الشرق والجنوب الشرقي وإليزي",
    heroTitle: "حيث تلتقي روح قسنطينة العالمة بجمال الرياضيات.",
    heroSubtitle:
      "دُشّنت الثانوية الجهوية للرياضيات الصادق حماني في أكتوبر 2024 بحي الدقسي عبد السلام، لتجمع نخب التلاميذ العلميين من ولايات الشرق والجنوب الشرقي الجزائري.",
    ctaHistory: "ابدأ رحلة التاريخ",
    ctaAdmissions: "شروط القبول والخريطة",
    stats: [
      { start: 2000, end: 2024, prefix: "", suffix: "", label: "سنة التدشين الرسمي", accent: "text-[#F3D689]" },
      { start: 0, end: 22, prefix: "", suffix: "", label: "ولاية ضمن الإشعاع الجهوي", accent: "text-[#5EEAD4]" },
      { start: 0, end: 1, prefix: "#", suffix: "", label: "المرتبة الأولى ما بين الثانويات", accent: "text-[#FDBA74]" },
      { start: 0, end: 100, prefix: "", suffix: "%", label: "حماية وعزل للبيانات المدرسية", accent: "text-[#93C5FD]" },
    ],
    historySectionTag: "العمارة والذاكرة",
    historySectionTitle: "أربع ركائز تحت أقواس قصر الباي",
    historySectionDesc:
      "يحمل كل فصل لوناً من التراث القسنطيني ويروي قصته بحركة متدرجة مع كل تمرير على الصفحة.",
    openChapter: "افتح الفصل",
    admissionsTag: "الإشعاع الجهوي والقبول",
    admissionsTitle: "قطب علمي منفتح على الشرق والجنوب الشرقي",
    admissionsSubtitle:
      "من الساحل المتوسطي إلى الأوراس والجنوب الشرقي وإليزي، يتم الانتقاء بعد شهادة التعليم المتوسط وفق الترتيب بالمعدل الموزون.",
    formulaTag: "صيغة القبول المعتمدة",
    formulaTitle: "حساب المعدل الموزون للالتحاق بالثانوية",
    formulaResult: "المعدل الموزون",
    formulaMath: "علامة الرياضيات في BEM",
    formulaBem: "معدل شهادة التعليم المتوسط",
    formulaNote:
      "يتم ترتيب المترشحين بعد نتائج شهادة التعليم المتوسط بناءً على هذه الصيغة وفق بطاقة الرغبات الرسمية الصادرة عن مديريات التربية.",
    docsTitle: "الوثائق والمعلومات الرسمية",
    searchPlaceholder: "ابحث في الوثائق: القبول، النظام الداخلي، BEM...",
    quickTopics: ["Admission", "Internat", "BEM"],
    sourceLabel: "وثيقة رسمية من الإدارة",
    noDocs: "لا توجد وثيقة مطابقة حالياً.",
    clubsTag: "الحياة المدرسية والإبداع",
    clubsTitle: "نوادي الثانوية العلمية والثقافية",
    clubsSubtitle:
      "فضاء نابض بالمبادرة والإبداع يحتضن مواهب التلاميذ في الأولمبياد، الروبوتيك، الفلك، الشطرنج، اللغات والإعلام.",
    clubsFbNote: "تابعوا أنشطة النوادي وورشاتها مباشرة عبر صفحتنا الرسمية على فيسبوك.",
    challengeTag: "سبورة السيمينار · بالعربية أولاً",
    challengeTitle: "تحدي الرياضيات الأسبوعي",
    challengeSubtitle:
      "حاول أولاً على الورق أو افتح اللوحة التفاعلية بالأسفل قبل كشف التلميحات المتدرجة للحفاظ على متعة البرهان.",
    revealHint: "إظهار التلميح التالي",
    allHintsShown: "تم عرض جميع التلميحات",
    hintLabel: "تلميح",
    openScratchpad: "فتح لوحة المسودة",
    closeScratchpad: "إغلاق اللوحة",
    clearBoard: "مسح",
    scratchpadHint: "ارسم أشكالك ومعادلاتك مباشرة (تبقى على جهازك فقط).",
    noChallenge: "سيتم نشر تحدي الأسبوع الجديد قريباً.",
    newsTag: "التتويجات والصفحة الرسمية",
    newsTitle: "آخر المنشورات والإنجازات الرسمية",
    trophyBadge: "تتويج ولائي",
    trophyTitle: "المرتبة الأولى — نهائي مسابقة ما بين الثانويات بقسنطينة",
    trophyDesc:
      "تألق تلاميذ الثانوية الجهوية للرياضيات الصادق حماني بانتزاع المرتبة الأولى ولائياً، تأكيداً لمسار التميز العلمي منذ الانطلاقة.",
    fbCardTag: "تحديث تلقائي · Facebook",
    fbCardTitle: "مباشرة من صفحة الثانوية على فيسبوك",
    fbCardButton: "زيارة الصفحة الرسمية ↗",
    fbPendingTitle: "جاهز للربط المباشر بصفحة فيسبوك",
    fbPendingDesc:
      "بمجرد وضع رابط صفحة الثانوية الرسمية في إعدادات الموقع (lib/site-config.ts أو Vercel)، ستظهر جميع المنشورات والصور الجديدة هنا تلقائياً.",
    noNews: "لا توجد إعلانات عمومية إضافية حالياً.",
    footerNote:
      "حي الدقسي عبد السلام، قسنطينة — منصة مؤسساتية آمنة لا تعرض أي بيانات شخصية للتلاميذ.",
    easterTitle: "الهندسة السرية لقسنطينة",
    easterDesc:
      "تجمع هذه المنصة ثلاث بصمات هندسية: منحنى السلسلة y = a·cosh(x/a) للجسور المعلقة، الأقواس المفصصة لقصر أحمد باي، وزخرفة النجمة الثمانية ذات التناظر D₈.",
    close: "إغلاق",
    loading: "جارٍ التحميل...",
  },
  fr: {
    brand: "Lycée Régional des Mathématiques",
    subBrand: "Sadek Hamani · Constantine",
    navHistory: "Histoire",
    navAdmissions: "Admissions & Carte",
    navClubs: "Clubs",
    navChallenge: "Défi Maths",
    navNews: "Actualités",
    login: "Espace Membre",
    portal: "Mon Espace",
    historyMenuIntro: "Parcours scrollytelling en 4 actes",
    historyChapters: [
      {
        num: "I",
        slug: "mathematiques",
        title: "Histoire des Mathématiques",
        subtitle: "De la géométrie antique aux théorèmes modernes",
        excerpt: "Découvrez en mouvement comment l’humanité a bâti le langage le plus pur de la raison.",
      },
      {
        num: "II",
        slug: "constantine",
        title: "Constantine, cité du savoir",
        subtitle: "Ibn al-Qunfudh, foyers savants & ponts suspendus",
        excerpt: "De l’astronomie médiévale à la courbe de la chaînette au-dessus du Rhumel.",
      },
      {
        num: "III",
        slug: "sadek-hamani",
        title: "Sadek Hamani",
        subtitle: "Figure emblématique d’El Tarbiya wa El Taâlim",
        excerpt: "Portrait animé d’un bâtisseur d’éducation constantinois dont le nom inspire l’exigence.",
      },
      {
        num: "IV",
        slug: "lycee",
        title: "L’Histoire du Lycée",
        subtitle: "Inauguré le 3 octobre 2024 à Daksi Abdeslam",
        excerpt: "Naissance du pôle régional de l’Est et du Sud-Est, premiers trophées et avenir.",
      },
    ],
    eyebrow: "Pôle Régional d’Excellence · Est, Sud-Est & Illizi",
    heroTitle: "Là où l’âme savante de Constantine rencontre la beauté des mathématiques.",
    heroSubtitle:
      "Inauguré en octobre 2024 à la Cité Daksi Abdeslam, le Lycée Régional des Mathématiques Sadek Hamani fédère les jeunes talents scientifiques de tout l’Est et du Sud-Est algérien.",
    ctaHistory: "Lancer le voyage Histoire",
    ctaAdmissions: "Admissions & Carte de l’Est",
    stats: [
      { start: 2000, end: 2024, prefix: "", suffix: "", label: "Année d’inauguration officielle", accent: "text-[#F3D689]" },
      { start: 0, end: 22, prefix: "", suffix: "", label: "Wilayas sur la carte régionale", accent: "text-[#5EEAD4]" },
      { start: 0, end: 1, prefix: "N°", suffix: "", label: "Finale wilaya inter-lycées", accent: "text-[#FDBA74]" },
      { start: 0, end: 100, prefix: "", suffix: "%", label: "Données scolaires cloisonnées", accent: "text-[#93C5FD]" },
    ],
    historySectionTag: "Architecture & Mémoire",
    historySectionTitle: "Quatre piliers sous les arcs du Palais",
    historySectionDesc:
      "Chaque pilier porte une nuance du patrimoine constantinois et déroule son récit en mouvement au fil de votre lecture.",
    openChapter: "Ouvrir l’acte",
    admissionsTag: "Rayonnement Est, Sud-Est & Illizi",
    admissionsTitle: "Un pôle ouvert sur tout l’Est algérien",
    admissionsSubtitle:
      "Du littoral méditerranéen aux Aurès, au Sud-Est et jusqu’à Illizi, les élèves admis après le BEM rejoignent Constantine sur moyenne pondérée.",
    formulaTag: "Formule Officielle d’Admission",
    formulaTitle: "Calcul de la moyenne pondérée",
    formulaResult: "Moyenne pondérée",
    formulaMath: "Note Maths au BEM",
    formulaBem: "Moyenne du BEM",
    formulaNote:
      "Le classement des candidats après les résultats du BEM repose sur cette formule officielle, via la fiche de vœux transmise par les Directions de l’Éducation.",
    docsTitle: "Documents & informations officielles",
    searchPlaceholder: "Rechercher dans les documents : BEM, internat, admission...",
    quickTopics: ["Admission", "Internat", "BEM"],
    sourceLabel: "Document officiel de l’administration",
    noDocs: "Aucun document trouvé pour ce mot-clé.",
    clubsTag: "Vie de Campus & Talents",
    clubsTitle: "Les clubs scientifiques et culturels du lycée",
    clubsSubtitle:
      "Bien au-delà des salles de cours, nos élèves animent des clubs d’olympiades, robotique, astronomie, échecs, éloquence et médias.",
    clubsFbNote: "Retrouvez toute la vie des clubs et leurs photos sur notre page Facebook officielle.",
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
    newsTag: "Palmarès & Page Facebook",
    newsTitle: "Distinctions & fil d’actualités officiel",
    trophyBadge: "Trophée Wilaya",
    trophyTitle: "1re place — Finale de wilaya du concours inter-lycées",
    trophyDesc:
      "Les élèves du Lycée Régional des Mathématiques Sadek Hamani se sont illustrés en remportant la finale de wilaya de Constantine.",
    fbCardTag: "Synchronisé · Facebook",
    fbCardTitle: "En direct de notre page Facebook",
    fbCardButton: "Ouvrir la page Facebook ↗",
    fbPendingTitle: "Flux Facebook prêt à être relié",
    fbPendingDesc:
      "Dès que l’URL de la page Facebook officielle est collée dans lib/site-config.ts (ou dans Vercel), toutes les nouvelles publications et photos s’affichent ici en direct.",
    noNews: "Aucune annonce publique supplémentaire pour le moment.",
    footerNote:
      "Cité Daksi Abdeslam, Constantine — Plateforme institutionnelle sécurisée (aucune donnée d’élève exposée publiquement).",
    easterTitle: "Géométrie secrète de Constantine",
    easterDesc:
      "Ce site associe trois géométries emblématiques : la chaînette y = a·cosh(x/a) des ponts suspendus, les arcs polylobés du Palais d’Ahmed Bey et le pavage zellige octogonal Khatam de groupe diédral D₈.",
    close: "Fermer",
    loading: "Synchronisation...",
  },
  en: {
    brand: "Regional High School of Mathematics",
    subBrand: "Sadek Hamani · Constantine",
    navHistory: "History",
    navAdmissions: "Admissions & Map",
    navClubs: "Clubs",
    navChallenge: "Math Challenge",
    navNews: "News",
    login: "Member Portal",
    portal: "My Portal",
    historyMenuIntro: "Interactive 4-Act Scrollytelling",
    historyChapters: [
      {
        num: "I",
        slug: "mathematiques",
        title: "History of Mathematics",
        subtitle: "From ancient geometry to modern theorems",
        excerpt: "Follow in motion how humanity crafted the purest language of reason.",
      },
      {
        num: "II",
        slug: "constantine",
        title: "Constantine, City of Knowledge",
        subtitle: "Ibn al-Qunfudh, scholarship & suspension bridges",
        excerpt: "From medieval astronomy to the catenary cables spanning the Rhumel gorges.",
      },
      {
        num: "III",
        slug: "sadek-hamani",
        title: "Sadek Hamani",
        subtitle: "Iconic educator of El Tarbiya wa El Taâlim",
        excerpt: "Animated tribute to a Constantine educational pioneer whose name stands for rigor.",
      },
      {
        num: "IV",
        slug: "lycee",
        title: "Story of the School",
        subtitle: "Inaugurated Oct 3, 2024 in Cité Daksi Abdeslam",
        excerpt: "Birth of the Eastern & South-Eastern regional hub, early trophies, and the road ahead.",
      },
    ],
    eyebrow: "Regional Center of Excellence · East, South-East & Illizi",
    heroTitle: "Where Constantine’s scholarly soul meets the beauty of mathematics.",
    heroSubtitle:
      "Inaugurated in October 2024 in Cité Daksi Abdeslam, Sadek Hamani Regional High School of Mathematics brings together top young scientific minds from across Eastern and South-Eastern Algeria.",
    ctaHistory: "Start the History Journey",
    ctaAdmissions: "Admissions & Regional Map",
    stats: [
      { start: 2000, end: 2024, prefix: "", suffix: "", label: "Official inauguration year", accent: "text-[#F3D689]" },
      { start: 0, end: 22, prefix: "", suffix: "", label: "Wilayas across the regional map", accent: "text-[#5EEAD4]" },
      { start: 0, end: 1, prefix: "#", suffix: "", label: "Wilaya inter-school finals", accent: "text-[#FDBA74]" },
      { start: 0, end: 100, prefix: "", suffix: "%", label: "Private student data isolation", accent: "text-[#93C5FD]" },
    ],
    historySectionTag: "Architecture & Heritage",
    historySectionTitle: "Four pillars beneath the Palace arches",
    historySectionDesc:
      "Each chapter carries a signature hue of Constantine’s heritage and unfolds dynamically as you scroll.",
    openChapter: "Open Act",
    admissionsTag: "East, South-East & Illizi Reach",
    admissionsTitle: "A hub welcoming students from all of Eastern Algeria",
    admissionsSubtitle:
      "From the Mediterranean coast to the Aures, the South-East, and Illizi, top BEM graduates qualify through the weighted average ranking.",
    formulaTag: "Official Admission Formula",
    formulaTitle: "Weighted Average Calculation",
    formulaResult: "Weighted Average",
    formulaMath: "BEM Math Score",
    formulaBem: "BEM Overall Average",
    formulaNote:
      "Candidate ranking after the national BEM exam is determined using this official weighted formula through the Ministry’s orientation process.",
    docsTitle: "Official documents & guidance",
    searchPlaceholder: "Search documents: BEM, boarding, admission...",
    quickTopics: ["Admission", "Internat", "BEM"],
    sourceLabel: "Official administration document",
    noDocs: "No matching official document found.",
    clubsTag: "Campus Life & Innovation",
    clubsTitle: "Scientific & cultural student clubs",
    clubsSubtitle:
      "Beyond classrooms, our students lead vibrant clubs in Olympiads, robotics, astronomy, chess, debate, and scientific media.",
    clubsFbNote: "Follow our clubs’ workshops and photos live on our official Facebook page.",
    challengeTag: "Seminar Chalkboard",
    challengeTitle: "Weekly Math Challenge",
    challengeSubtitle:
      "Try working it out on paper or open the interactive scratchpad below before revealing progressive hints.",
    revealHint: "Reveal next hint",
    allHintsShown: "All hints revealed",
    hintLabel: "Hint",
    openScratchpad: "Open interactive scratchpad",
    closeScratchpad: "Hide scratchpad",
    clearBoard: "Clear",
    scratchpadHint: "Sketch diagrams or equations locally (stays 100% on your device).",
    noChallenge: "The next weekly challenge will be published shortly.",
    newsTag: "Honors & Facebook Feed",
    newsTitle: "Distinctions & official news feed",
    trophyBadge: "Wilaya Trophy",
    trophyTitle: "1st Place — Constantine Wilaya Inter-High-School Finals",
    trophyDesc:
      "Students of Sadek Hamani Regional High School of Mathematics claimed 1st place at the Constantine wilaya finals, affirming the school’s early excellence.",
    fbCardTag: "Live Feed · Facebook",
    fbCardTitle: "Live from our Facebook Page",
    fbCardButton: "Visit Facebook Page ↗",
    fbPendingTitle: "Ready to connect your Facebook Page",
    fbPendingDesc:
      "Once the school’s official Facebook URL is pasted in lib/site-config.ts (or Vercel env), all live posts and photos automatically appear right here.",
    noNews: "No additional public announcements at this time.",
    footerNote:
      "Cité Daksi Abdeslam, Constantine — Secure institutional platform (no personal student data exposed publicly).",
    easterTitle: "Hidden Geometry of Constantine",
    easterDesc:
      "This platform unites three mathematical signatures: the catenary curve y = a·cosh(x/a) of suspension bridges, the polylobed arches of Ahmed Bey Palace, and the octagonal Khatam zellige with dihedral symmetry D₈.",
    close: "Close",
    loading: "Syncing...",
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
        <span dir="ltr" key={i} className="inline-block px-0.5 font-serif italic text-[#F3D689]">
          {renderMathSegment(part.slice(1, -1), `m-${i}`)}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function PublicHome() {
  // Arabe par défaut (Remarques 2 et 9)
  const [locale, setLocale] = useState<Locale>("ar");
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [challenge, setChallenge] = useState<MathChallenge | null>(null);
  const [docs, setDocs] = useState<RagDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);

  // Défi Maths & Brouillon
  const [hintsVisible, setHintsVisible] = useState(0);
  const [showBoard, setShowBoard] = useState(false);
  const [penColor, setPenColor] = useState<"#FAF7F0" | "#F3D689" | "#5EEAD4" | "#FDBA74">("#FAF7F0");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  // Recherche documents & clin d'œil φ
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

  const fbIframeUrl = FACEBOOK_PAGE_URL
    ? `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
        FACEBOOK_PAGE_URL
      )}&tabs=timeline&width=500&height=430&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`
    : null;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={bodyFontStyle}
      className="min-h-screen bg-[#FAF7F0] text-[#0B192C] selection:bg-[#0F766E] selection:text-white"
    >
      {/* Barre de progression */}
      <div className="fixed left-0 top-0 z-[90] h-[3px] w-full bg-transparent">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#14B8A6] via-[#E8C87D] to-[#D97757] transition-[width] duration-150"
        />
      </div>

      {/* Remarque 1 : En-tête verre fumé opaque toujours lisible sur fond clair + menu Histoire 100% opaque */}
      <header className="sticky top-0 z-[70] border-b border-[#C49A45]/35 bg-[#0B192C]/95 text-[#FAF7F0] shadow-[0_10px_32px_-8px_rgba(6,16,30,0.45)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-3">
          <Link href="/" className="group flex items-center gap-3">
            <LyceeEmblem className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:rotate-12" />
            <div className="space-y-1">
              <p
                style={headingFontStyle}
                className={`text-base font-semibold tracking-wide text-[#FAF7F0] sm:text-lg ${
                  isRtl ? "leading-relaxed" : "leading-tight"
                }`}
              >
                {t.brand}
              </p>
              <p className="text-[11px] leading-none tracking-wide text-[#5EEAD4]">
                {t.subBrand}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#FAF7F0] lg:flex">
            <div className="relative">
              <button
                type="button"
                onClick={() => setHistoryOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[#FAF7F0] transition-colors hover:bg-[#132B47] hover:text-[#F3D689]"
              >
                <span>{t.navHistory}</span>
                <span className="text-[10px] text-[#5EEAD4]">▾</span>
              </button>

              {historyOpen && (
                <div
                  onMouseLeave={() => setHistoryOpen(false)}
                  className={`absolute top-full z-[80] mt-2 w-80 rounded-2xl border border-[#C49A45]/55 bg-[#0B192C] p-3 text-[#FAF7F0] shadow-[0_24px_60px_-10px_rgba(4,12,24,0.92)] ${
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
                        className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#152E4D]"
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
                          <p className="text-xs font-semibold text-[#FAF7F0]">{ch.title}</p>
                          <p className="mt-0.5 text-[11px] text-[#FAF7F0]/70">{ch.subtitle}</p>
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
            <a href="#clubs" className="transition-colors hover:text-[#F3D689]">
              {t.navClubs}
            </a>
            <a href="#defi" className="transition-colors hover:text-[#F3D689]">
              {t.navChallenge}
            </a>
            <a href="#actualites" className="transition-colors hover:text-[#F3D689]">
              {t.navNews}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {/* Sélecteur trilingue AR | FR | EN (Remarque 10) */}
            <div
              dir="ltr"
              className="flex overflow-hidden rounded-lg border border-[#14B8A6]/45 bg-[#081526]"
            >
              {(
                [
                  { id: "ar", label: "ع" },
                  { id: "fr", label: "FR" },
                  { id: "en", label: "EN" },
                ] as const
              ).map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setLocale(lang.id)}
                  className={`px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    locale === lang.id
                      ? "bg-[#0F766E] text-white"
                      : "text-[#5EEAD4]/80 hover:bg-[#132B47] hover:text-white"
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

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

      {/* HERO IMMERSIF */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#081424] via-[#0B1E36] to-[#0D2C3A] text-[#FAF7F0]">
        <KhatamPatternOverlay
          color="#C49A45"
          accentColor="#14B8A6"
          opacity={0.07}
          patternId="khatam-hero-bg"
        />
        <FloatingMathField tone="dark" />

        <div aria-hidden="true" className="animate-ambient-orb pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#1D4E89]/35 blur-3xl" />
        <div aria-hidden="true" className="animate-ambient-orb pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-[#0F766E]/30 blur-3xl" />
        <div aria-hidden="true" className="animate-ambient-orb pointer-events-none absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-[#B85D3B]/18 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pb-20 sm:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/45 bg-[#0F766E]/25 px-4 py-1.5 text-xs font-medium text-[#5EEAD4] shadow-sm backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#5EEAD4] shadow-[0_0_8px_#5EEAD4]" />
                <span>{t.eyebrow}</span>
              </div>

              {/* Remarque 2 : Interligne aéré pour les titres en arabe */}
              <h1
                style={headingFontStyle}
                className={`mt-7 text-4xl font-semibold tracking-tight text-[#FAF7F0] sm:text-5xl lg:text-[3.4rem] ${
                  isRtl ? "leading-[1.5] sm:leading-[1.48]" : "leading-[1.12]"
                }`}
              >
                {t.heroTitle}
              </h1>

              <p
                className={`mt-6 max-w-xl text-sm text-[#FAF7F0]/80 sm:text-base ${
                  isRtl ? "leading-[1.9]" : "leading-relaxed"
                }`}
              >
                {t.heroSubtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#histoire"
                  className="btn-prestige-shimmer inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#C49A45] via-[#DFB763] to-[#C49A45] px-6 py-3 text-sm font-semibold text-[#0B192C] shadow-[0_12px_32px_-8px_rgba(196,154,69,0.65)] transition-transform hover:-translate-y-0.5"
                >
                  {t.ctaHistory}
                </a>
                <a
                  href="#admissions"
                  className="inline-flex items-center justify-center rounded-xl border border-[#5EEAD4]/40 bg-[#0F766E]/20 px-6 py-3 text-sm font-medium text-[#FAF7F0] shadow-md backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#5EEAD4] hover:bg-[#0F766E]/35"
                >
                  {t.ctaAdmissions}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ConstantineCatenaryCanvas locale={locale} />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[#C49A45]/25 pt-8 sm:grid-cols-4">
            {t.stats.map((item) => (
              <div
                key={item.label}
                className="group rounded-2xl border border-[#C49A45]/25 bg-[#0A192E]/80 px-5 py-4 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.55),0_4px_12px_-4px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#5EEAD4]/55"
              >
                <p style={headingFontStyle} className={`text-2xl font-bold sm:text-3xl ${item.accent}`}>
                  <AnimatedCounter
                    start={item.start}
                    end={item.end}
                    prefix={item.prefix}
                    suffix={item.suffix}
                  />
                </p>
                <p className="mt-1.5 text-xs text-[#FAF7F0]/75">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <BeyArcadeDivider />
      </section>

      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-12 top-24 opacity-25">
          <ZelligeRosette className="h-44 w-44" />
        </div>
        <div className="pointer-events-none absolute -left-14 top-[42%] opacity-20">
          <ZelligeRosette className="h-52 w-52" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl space-y-28 px-6 py-24">
          {/* SECTION 1 — LES 4 PILIERS D'HISTOIRE */}
          <section id="histoire" className="scroll-mt-24">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F766E]">
                {t.historySectionTag}
              </p>
              <h2
                style={headingFontStyle}
                className={`mt-2 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl ${
                  isRtl ? "leading-[1.45]" : "leading-tight"
                }`}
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
                  <ScrollReveal key={chapter.slug} delay={idx * 90}>
                    <Link
                      href={`/histoire#${chapter.slug}`}
                      className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#C49A45]/25 bg-white shadow-[0_12px_30px_-10px_rgba(11,25,44,0.14),0_4px_12px_-4px_rgba(11,25,44,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_54px_-16px_rgba(11,25,44,0.26),0_8px_20px_-6px_rgba(11,25,44,0.1)] ${theme.borderHover}`}
                    >
                      <div>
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
                            className={`mt-3 text-xl font-semibold text-[#0B192C] ${
                              isRtl ? "leading-[1.45]" : "leading-snug"
                            }`}
                          >
                            {chapter.title}
                          </h3>
                          <p className={`mt-1.5 text-xs font-semibold ${theme.badgeText}`}>
                            {chapter.subtitle}
                          </p>
                          <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                            {chapter.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#0B192C]/8 bg-[#FAF7F0]/70 px-6 py-3.5 text-xs font-semibold text-[#0B192C]">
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

          {/* SECTION 2 — CARTE DE L'EST + FORMULE OFFICIELLE + DOCUMENTS (sans simulateur ni IA fixe) */}
          <section id="admissions" className="scroll-mt-24">
            <ScrollReveal className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
                {t.admissionsTag}
              </p>
              <h2
                style={headingFontStyle}
                className={`mt-2 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl ${
                  isRtl ? "leading-[1.45]" : "leading-tight"
                }`}
              >
                {t.admissionsTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3A475A]">
                {t.admissionsSubtitle}
              </p>
            </ScrollReveal>

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <ScrollReveal className="lg:col-span-7">
                <EasternAlgeriaMap locale={locale} />
              </ScrollReveal>

              <ScrollReveal delay={120} className="space-y-6 lg:col-span-5">
                {/* Remarque 4 : Formule officielle (Note Maths BEM x 2 + Moyenne BEM) / 3 */}
                <div className="relative overflow-hidden rounded-3xl border border-[#C49A45]/40 bg-white p-6 shadow-[0_14px_34px_-12px_rgba(11,25,44,0.16),0_4px_12px_-4px_rgba(11,25,44,0.06)]">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                    {t.formulaTag}
                  </p>
                  <h3
                    style={headingFontStyle}
                    className={`mt-1.5 text-2xl font-semibold text-[#0B192C] ${
                      isRtl ? "leading-[1.4]" : "leading-snug"
                    }`}
                  >
                    {t.formulaTitle}
                  </h3>

                  <div className="mt-5 rounded-2xl border border-[#C49A45]/40 bg-gradient-to-br from-[#0B192C] via-[#10243E] to-[#0D323A] px-4 py-6 text-center text-[#FAF7F0] shadow-inner">
                    <p className="text-xs font-semibold text-[#5EEAD4]">
                      {t.formulaResult} =
                    </p>
                    <div className="mt-3 inline-flex flex-col items-center">
                      <div className="flex flex-wrap items-center justify-center gap-1.5 px-2 text-xs font-semibold text-[#FAF7F0] sm:text-sm">
                        <span className="rounded-md bg-[#C49A45]/20 px-2 py-1 text-[#F3D689]">
                          ({t.formulaMath} × 2)
                        </span>
                        <span className="font-mono text-[#5EEAD4]">+</span>
                        <span className="rounded-md bg-[#14B8A6]/20 px-2 py-1 text-[#FAF7F0]">
                          {t.formulaBem}
                        </span>
                      </div>
                      <div className="my-2.5 h-[2px] w-full rounded-full bg-gradient-to-r from-[#14B8A6] via-[#F3D689] to-[#14B8A6]" />
                      <span className="font-mono text-lg font-bold text-[#F3D689]">3</span>
                    </div>
                  </div>

                  <p className="mt-4 rounded-xl bg-[#FAF7F0] px-3.5 py-2.5 text-xs leading-relaxed text-[#475569]">
                    {t.formulaNote}
                  </p>
                </div>

                {/* Documents officiels uniquement (Remarque 5 : assistant IA non flottant supprimé) */}
                <div className="rounded-3xl border border-[#0F766E]/25 bg-white p-6 shadow-[0_14px_34px_-12px_rgba(11,25,44,0.14),0_4px_12px_-4px_rgba(11,25,44,0.05)]">
                  <h3 className="text-sm font-semibold text-[#0B192C]">{t.docsTitle}</h3>

                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="mt-3 w-full rounded-xl border border-[#0B192C]/15 bg-[#FAF7F0] px-4 py-2.5 text-xs text-[#0B192C] placeholder:text-[#64748B] focus:border-[#0F766E] focus:outline-none sm:text-sm"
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
                          className="rounded-xl border border-[#0B192C]/10 bg-[#FCF9F2] p-4 shadow-xs transition-all hover:border-[#0F766E]/45 hover:shadow-sm"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-semibold text-[#0B192C]">{doc.title}</h4>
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

          {/* SECTION 3 (Remarque 8) — LES CLUBS DU LYCÉE */}
          <section id="clubs" className="scroll-mt-24">
            <ScrollReveal className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F766E]">
                  {t.clubsTag}
                </p>
                <h2
                  style={headingFontStyle}
                  className={`mt-2 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl ${
                    isRtl ? "leading-[1.45]" : "leading-tight"
                  }`}
                >
                  {t.clubsTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#3A475A]">
                  {t.clubsSubtitle}
                </p>
              </div>
              {FACEBOOK_PAGE_URL && (
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#0F766E]/35 bg-white px-4 py-2 text-xs font-semibold text-[#0F766E] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0F766E] hover:text-white"
                >
                  {t.fbCardButton}
                </a>
              )}
            </ScrollReveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {LYCEE_CLUBS.map((club, idx) => (
                <ScrollReveal key={club.id} delay={idx * 70}>
                  <article className="group flex h-full flex-col justify-between rounded-3xl border border-[#C49A45]/25 bg-white p-6 shadow-[0_12px_30px_-10px_rgba(11,25,44,0.13),0_4px_12px_-4px_rgba(11,25,44,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C49A45] hover:shadow-[0_24px_48px_-14px_rgba(11,25,44,0.22)]">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-bold text-[#0B192C] shadow-xs"
                          style={{ backgroundColor: `${club.accent}30` }}
                        >
                          {club.icon}
                        </span>
                        <span
                          className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold"
                          style={{
                            backgroundColor: `${club.accent}22`,
                            color: "#0B192C",
                          }}
                        >
                          {locale === "ar"
                            ? club.tagAr
                            : locale === "en"
                            ? club.tagEn
                            : club.tagFr}
                        </span>
                      </div>

                      <h3
                        style={headingFontStyle}
                        className={`mt-4 text-xl font-semibold text-[#0B192C] ${
                          isRtl ? "leading-[1.45]" : "leading-snug"
                        }`}
                      >
                        {locale === "ar"
                          ? club.nameAr
                          : locale === "en"
                          ? club.nameEn
                          : club.nameFr}
                      </h3>

                      <p className="mt-2.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {locale === "ar"
                          ? club.descAr
                          : locale === "en"
                          ? club.descEn
                          : club.descFr}
                      </p>
                    </div>

                    <div
                      className="mt-5 h-1 w-12 rounded-full transition-all duration-300 group-hover:w-20"
                      style={{ backgroundColor: club.accent }}
                    />
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <p className="mt-5 text-center text-xs text-[#64748B]">{t.clubsFbNote}</p>
          </section>

          {/* SECTION 4 (Remarque 9) — DÉFI MATHS EN ARABE EN PREMIER */}
          <ScrollReveal>
            <section id="defi" className="scroll-mt-24">
              <div className="relative overflow-hidden rounded-3xl border border-[#C49A45]/45 bg-gradient-to-br from-[#09182B] via-[#0D243C] to-[#0B3238] p-7 text-[#FAF7F0] shadow-[0_28px_70px_-20px_rgba(8,20,36,0.72)] sm:p-11">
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
                      className={`mt-1.5 text-3xl font-semibold tracking-tight text-[#FAF7F0] ${
                        isRtl ? "leading-[1.45]" : "leading-tight"
                      }`}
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
                    {/* Titre arabe affiché en priorité */}
                    <h3
                      style={headingFontStyle}
                      className={`text-2xl font-semibold text-[#F3D689] ${
                        isRtl ? "leading-[1.45]" : "leading-snug"
                      }`}
                    >
                      {locale === "ar"
                        ? challenge.title_ar || challenge.title_fr
                        : challenge.title_fr || challenge.title_ar}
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

          {/* SECTION 5 (Remarque 7) — PALMARÈS, ACTUALITÉS & FLUX FACEBOOK EN DIRECT */}
          <section id="actualites" className="scroll-mt-24">
            <ScrollReveal className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A742B]">
                {t.newsTag}
              </p>
              <h2
                style={headingFontStyle}
                className={`mt-2 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl ${
                  isRtl ? "leading-[1.45]" : "leading-tight"
                }`}
              >
                {t.newsTitle}
              </h2>
            </ScrollReveal>

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              {/* Colonne gauche : Palmarès + Annonces Supabase */}
              <div className="space-y-6 lg:col-span-7">
                <ScrollReveal>
                  <article className="relative overflow-hidden rounded-3xl border border-[#C49A45]/45 bg-gradient-to-br from-[#0B192C] via-[#132C4A] to-[#0F4C4A] p-7 text-[#FAF7F0] shadow-[0_20px_48px_-16px_rgba(11,25,44,0.5)]">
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
                        className={`mt-4 text-2xl font-semibold text-[#FAF7F0] ${
                          isRtl ? "leading-[1.45]" : "leading-snug"
                        }`}
                      >
                        {t.trophyTitle}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#FAF7F0]/80">
                        {t.trophyDesc}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>

                <div className="grid gap-5 sm:grid-cols-2">
                  {loading ? (
                    <p className="text-sm text-[#64748B]">{t.loading}</p>
                  ) : announcements.length > 0 ? (
                    announcements.map((item, idx) => (
                      <ScrollReveal key={item.id} delay={(idx + 1) * 80}>
                        <article className="h-full rounded-3xl border border-[#C49A45]/25 bg-white p-6 shadow-[0_12px_30px_-10px_rgba(11,25,44,0.14),0_4px_12px_-4px_rgba(11,25,44,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F766E]/55 hover:shadow-[0_22px_45px_-16px_rgba(11,25,44,0.22)]">
                          <div className="flex items-center justify-between gap-3 text-xs text-[#64748B]">
                            <span className="rounded-md bg-[#B85D3B]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#B85D3B]">
                              {item.category}
                            </span>
                            <time dateTime={item.created_at}>
                              {new Date(item.created_at).toLocaleDateString(
                                locale === "ar" ? "ar-DZ" : locale === "en" ? "en-GB" : "fr-FR",
                                { day: "numeric", month: "short", year: "numeric" }
                              )}
                            </time>
                          </div>
                          <h3
                            style={headingFontStyle}
                            className={`mt-3 text-xl font-semibold text-[#0B192C] ${
                              isRtl ? "leading-[1.45]" : "leading-snug"
                            }`}
                          >
                            {locale === "ar" && item.title_ar ? item.title_ar : item.title_fr}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#3A475A] sm:text-sm">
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
              </div>

              {/* Colonne droite : Flux officiel Facebook intégré en direct */}
              <ScrollReveal delay={100} className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#1D4E89]/30 bg-white p-6 shadow-[0_14px_36px_-12px_rgba(11,25,44,0.16),0_4px_12px_-4px_rgba(11,25,44,0.06)]">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#0B192C]/10 pb-4">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1D4E89]">
                          {t.fbCardTag}
                        </p>
                        <h3
                          style={headingFontStyle}
                          className="mt-1 text-xl font-semibold text-[#0B192C]"
                        >
                          {t.fbCardTitle}
                        </h3>
                      </div>
                      {FACEBOOK_PAGE_URL && (
                        <a
                          href={FACEBOOK_PAGE_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="shrink-0 rounded-lg bg-[#1D4E89] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#153B68]"
                        >
                          {t.fbCardButton}
                        </a>
                      )}
                    </div>

                    {fbIframeUrl ? (
                      <div className="mt-4 overflow-hidden rounded-2xl border border-[#0B192C]/10 bg-[#FAF7F0]">
                        <iframe
                          src={fbIframeUrl}
                          title="Facebook Lycée Sadek Hamani"
                          className="h-[430px] w-full border-0"
                          loading="lazy"
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        />
                      </div>
                    ) : (
                      <div className="mt-5 rounded-2xl border border-dashed border-[#1D4E89]/40 bg-[#FAF7F0] p-6 text-center">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1D4E89]/12 font-serif text-2xl font-bold text-[#1D4E89]">
                          f
                        </span>
                        <h4 className="mt-3 text-sm font-semibold text-[#0B192C]">
                          {t.fbPendingTitle}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                          {t.fbPendingDesc}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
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
            {FACEBOOK_PAGE_URL && (
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#5EEAD4] underline underline-offset-4 hover:text-white"
              >
                Facebook
              </a>
            )}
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
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#07111F]/80 p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[#C49A45]/50 bg-gradient-to-br from-[#0B192C] to-[#0D2E35] p-7 text-[#FAF7F0] shadow-2xl"
          >
            <p className="font-mono text-xs text-[#5EEAD4]">
              φ = (1 + √5) / 2 ≈ 1.6180339887…
            </p>
            <h3 style={headingFontStyle} className="mt-2 text-2xl font-semibold text-[#F3D689]">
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

      {/* Seul assistant IA visiteur : flottant en permanence */}
      <FloatingVisitorAi locale={locale} />
    </div>
  );
}
