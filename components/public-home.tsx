"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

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
    brand: "Lycée des Mathématiques",
    city: "Constantine",
    navIdentity: "L'établissement",
    navChallenge: "Défi Maths",
    navAdmissions: "Admissions & Infos",
    navNews: "Actualités",
    login: "Espace Membre",
    portal: "Mon Espace",
    eyebrow: "Pôle d'Excellence Scientifique • Constantine",
    heroTitle: "Former l'esprit scientifique par la rigueur mathématique.",
    heroSubtitle:
      "Un établissement public dédié aux filières mathématiques, alliant exigence académique, internat encadré et accompagnement pédagogique moderne.",
    ctaPrimary: "Découvrir les admissions",
    ctaSecondary: "Défi de la semaine",
    stats: [
      { value: "1AS – 3AS", label: "Filière Mathématiques" },
      { value: "5 Espaces", label: "Portail numérique unifié" },
      { value: "Internat", label: "Études encadrées & clubs" },
      { value: "100 %", label: "Données scolaires cloisonnées" },
    ],
    identityTag: "Identité académique",
    identityTitle: "Trois piliers au service de l'excellence",
    pillars: [
      {
        index: "01",
        title: "Exigence & Méthode",
        desc: "Un enseignement approfondi en mathématiques et sciences physiques centré sur la démonstration, la logique et la précision rédactionnelle.",
      },
      {
        index: "02",
        title: "Internat & Vie de Campus",
        desc: "Un cadre calme et structuré offrant hébergement, études accompagnées du soir et clubs scientifiques ouverts aux élèves venus de toute la région.",
      },
      {
        index: "03",
        title: "Olympiades & Orientation",
        desc: "Préparation dédiée aux compétitions nationales et internationales ainsi qu'aux grandes écoles supérieures d'ingénierie et de sciences.",
      },
    ],
    challengeTag: "Problème ouvert",
    challengeTitle: "Défi Maths de la semaine",
    challengeSubtitle:
      "Cherchez d'abord sur papier. Débloquez les indices un par un uniquement si vous bloquez — l'objectif est la démarche, pas la réponse immédiate.",
    revealHint: "Afficher l'indice suivant",
    allHintsShown: "Tous les indices sont affichés",
    hintLabel: "Indice",
    noChallenge: "Le prochain défi hebdomadaire sera publié très prochainement.",
    assistantTag: "Assistant Visiteurs",
    assistantTitle: "Questions sur les admissions & l'internat",
    assistantSubtitle:
      "Recherchez directement dans les documents officiels publiés par l'administration du lycée.",
    searchPlaceholder: "Ex. admission BEM, internat, filière...",
    quickTopics: ["Admission", "Internat", "BEM", "Clubs"],
    sourceLabel: "Document officiel",
    noDocs: "Aucun document ne correspond à cette recherche. Essayez un mot-clé plus simple.",
    newsTag: "Vie du lycée",
    newsTitle: "Actualités & annonces officielles",
    noNews: "Aucune annonce publique pour le moment.",
    footerNote:
      "Plateforme institutionnelle sécurisée — aucune donnée personnelle d'élève n'est exposée sur l'espace public.",
    loading: "Synchronisation avec le lycée...",
  },
  ar: {
    brand: "ثانوية الرياضيات",
    city: "قسنطينة",
    navIdentity: "المؤسسة",
    navChallenge: "تحدي الرياضيات",
    navAdmissions: "القبول والمعلومات",
    navNews: "المستجدات",
    login: "فضاء الأعضاء",
    portal: "فضائي الخاص",
    eyebrow: "قطب امتياز علمي • قسنطينة",
    heroTitle: "تكوين العقل العلمي بصرامة الرياضيات والمنطق.",
    heroSubtitle:
      "مؤسسة عمومية متخصصة في شعبة الرياضيات، تجمع بين التميز البيداغوجي، النظام الداخلي المؤطَّر والمرافقة التعليمية الحديثة.",
    ctaPrimary: "شروط القبول والتسجيل",
    ctaSecondary: "تحدي الأسبوع",
    stats: [
      { value: "1 – 3 ثانوي", label: "شعبة الرياضيات" },
      { value: "5 فضاءات", label: "بوابة رقمية موحدة" },
      { value: "النظام الداخلي", label: "مذاكرة مؤطرة ونوادٍ علمية" },
      { value: "100 %", label: "حماية صارمة للبيانات" },
    ],
    identityTag: "الهوية الأكاديمية",
    identityTitle: "ثلاث ركائز في خدمة التفوق العلمي",
    pillars: [
      {
        index: "01",
        title: "الصرامة والمنهجية",
        desc: "تكوين معمق في الرياضيات والعلوم الفيزيائية يركز على البرهان، التفكير التحليلي ودقة التحرير العلمي.",
      },
      {
        index: "02",
        title: "النظام الداخلي والحياة المدرسية",
        desc: "بيئة هادئة ومنظمة توفر الإيواء، حصص المذاكرة المسائية المؤطرة والنوادي العلمية لتلاميذ مختلف البلديات والولايات.",
      },
      {
        index: "03",
        title: "الأولمبياد والتوجيه الجامعي",
        desc: "تحضير خاص للمسابقات الوطنية والدولية وتوجيه نحو المدارس الوطنية العليا للهندسة والعلوم.",
      },
    ],
    challengeTag: "مسألة مفتوحة",
    challengeTitle: "تحدي الرياضيات الأسبوعي",
    challengeSubtitle:
      "حاول أولاً على الورق، ثم اكشف التلميحات تدريجياً عند الحاجة فقط — الهدف هو بناء البرهان وليس الحصول على الحل الجاهز.",
    revealHint: "إظهار التلميح التالي",
    allHintsShown: "تم عرض جميع التلميحات",
    hintLabel: "تلميح",
    noChallenge: "سيتم نشر تحدي الأسبوع الجديد قريباً.",
    assistantTag: "مساعد الزوار",
    assistantTitle: "الاستفسار حول القبول والنظام الداخلي",
    assistantSubtitle:
      "ابحث مباشرة في الوثائق الرسمية المنشورة من طرف إدارة الثانوية.",
    searchPlaceholder: "مثال: القبول، النظام الداخلي، BEM...",
    quickTopics: ["Admission", "Internat", "BEM", "Clubs"],
    sourceLabel: "وثيقة رسمية",
    noDocs: "لا توجد وثيقة مطابقة لهذا البحث حالياً.",
    newsTag: "حياة الثانوية",
    newsTitle: "آخر الأخبار والإعلانات الرسمية",
    noNews: "لا توجد إعلانات عمومية حالياً.",
    footerNote:
      "منصة مؤسساتية آمنة — لا يتم نشر أي بيانات شخصية للتلاميذ في الفضاء العمومي.",
    loading: "جارٍ تحميل البيانات...",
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
        <span key={i} className="font-serif italic text-slate-950 px-0.5">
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
  const [hintsVisible, setHintsVisible] = useState(0);
  const [query, setQuery] = useState("");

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

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-[#FAFAFA] text-slate-950 antialiased selection:bg-slate-900 selection:text-white"
    >
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAFAFA]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900 bg-slate-950 text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M18 5H7l6.5 7L7 19h11" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight text-slate-950">{t.brand}</p>
              <p className="text-[11px] text-slate-500">{t.city}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-slate-600 md:flex">
            <a href="#identite" className="transition-colors hover:text-slate-950">
              {t.navIdentity}
            </a>
            <a href="#defi" className="transition-colors hover:text-slate-950">
              {t.navChallenge}
            </a>
            <a href="#admissions" className="transition-colors hover:text-slate-950">
              {t.navAdmissions}
            </a>
            <a href="#actualites" className="transition-colors hover:text-slate-950">
              {t.navNews}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLocale(locale === "fr" ? "ar" : "fr")}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950"
            >
              {locale === "fr" ? "العربية" : "FR"}
            </button>
            <Link
              href={isLoggedIn ? "/portal" : "/login"}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-slate-800"
            >
              <span>{isLoggedIn ? t.portal : t.login}</span>
              <span aria-hidden="true">{isRtl ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero avec grille mathématique discrète */}
      <section className="relative overflow-hidden border-b border-slate-200/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_55%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pb-24 sm:pt-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>{t.eyebrow}</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {t.heroTitle}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#admissions"
                className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
              >
                {t.ctaPrimary}
              </a>
              <a
                href="#defi"
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                {t.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Bandeau chiffres clés */}
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200/80 bg-slate-200/80 sm:grid-cols-4">
            {t.stats.map((item) => (
              <div key={item.label} className="bg-white px-5 py-5">
                <p className="text-lg font-semibold tracking-tight text-slate-950">{item.value}</p>
                <p className="mt-1 text-xs text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-24 px-6 py-20">
        {/* Identité académique */}
        <section id="identite" className="scroll-mt-24">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              {t.identityTag}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              {t.identityTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {t.pillars.map((pillar) => (
              <article
                key={pillar.index}
                className="rounded-xl border border-slate-200/80 bg-white p-7 transition-colors hover:border-slate-300"
              >
                <span className="font-mono text-xs text-slate-400">{pillar.index}</span>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-950">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{pillar.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Défi Maths de la semaine (Live Supabase) */}
        <section id="defi" className="scroll-mt-24">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {t.challengeTag}
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-950">
                  {t.challengeTitle}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600">{t.challengeSubtitle}</p>
              </div>
              {challenge && (
                <span className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700">
                  {challenge.week_label}
                </span>
              )}
            </div>

            {loading ? (
              <p className="py-8 text-sm text-slate-400">{t.loading}</p>
            ) : challenge ? (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-slate-900">
                  {locale === "ar" && challenge.title_ar ? challenge.title_ar : challenge.title_fr}
                </h3>
                <div className="mt-4 rounded-xl border border-slate-200/80 bg-[#FAFAFA] px-6 py-6 text-base leading-relaxed text-slate-800 sm:text-lg">
                  {renderMathText(challenge.problem_latex)}
                </div>

                {hintsList.length > 0 && (
                  <div className="mt-6 space-y-3">
                    {hintsList.slice(0, hintsVisible).map((hint, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-700"
                      >
                        <span className="font-mono text-xs font-semibold uppercase text-slate-400">
                          {t.hintLabel} {idx + 1} ·{" "}
                        </span>
                        <span>{hint}</span>
                      </div>
                    ))}

                    <button
                      type="button"
                      disabled={hintsVisible >= hintsList.length}
                      onClick={() => setHintsVisible((v) => Math.min(v + 1, hintsList.length))}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {hintsVisible >= hintsList.length
                        ? t.allHintsShown
                        : `${t.revealHint} (${hintsVisible}/${hintsList.length})`}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <p className="py-8 text-sm text-slate-500">{t.noChallenge}</p>
            )}
          </div>
        </section>

        {/* Assistant Visiteurs & Documents officiels (Live Supabase) */}
        <section id="admissions" className="scroll-mt-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                {t.assistantTag}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                {t.assistantTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{t.assistantSubtitle}</p>

              <div className="mt-6">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.quickTopics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setQuery(query === topic ? "" : topic)}
                      className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                        query === topic
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {loading ? (
                <p className="text-sm text-slate-400">{t.loading}</p>
              ) : filteredDocs.length > 0 ? (
                filteredDocs.map((doc) => (
                  <article
                    key={doc.id}
                    className="rounded-xl border border-slate-200/80 bg-white p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-950">{doc.title}</h3>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-slate-600">
                        {doc.category}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{doc.content}</p>
                    <p className="mt-4 text-[11px] text-slate-400">{t.sourceLabel}</p>
                  </article>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                  {t.noDocs}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Actualités publiques (Live Supabase) */}
        <section id="actualites" className="scroll-mt-24">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                {t.newsTag}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                {t.newsTitle}
              </h2>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {loading ? (
              <p className="text-sm text-slate-400">{t.loading}</p>
            ) : announcements.length > 0 ? (
              announcements.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200/80 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                    <span className="rounded-md border border-slate-200 px-2 py-0.5 font-medium uppercase tracking-wide text-slate-600">
                      {item.category}
                    </span>
                    <time dateTime={item.created_at}>
                      {new Date(item.created_at).toLocaleDateString(
                        locale === "ar" ? "ar-DZ" : "fr-FR",
                        { day: "numeric", month: "long", year: "numeric" }
                      )}
                    </time>
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-950">
                    {locale === "ar" && item.title_ar ? item.title_ar : item.title_fr}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {locale === "ar" && item.content_ar ? item.content_ar : item.content_fr}
                  </p>
                </article>
              ))
            ) : (
              <p className="text-sm text-slate-500">{t.noNews}</p>
            )}
          </div>
        </section>
      </main>

      {/* Footer institutionnel sobre */}
      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-slate-900">
              {t.brand} — {t.city}
            </p>
            <p className="mt-1">{t.footerNote}</p>
          </div>
          <Link
            href={isLoggedIn ? "/portal" : "/login"}
            className="font-medium text-slate-700 underline underline-offset-4 hover:text-slate-950"
          >
            {isLoggedIn ? t.portal : t.login}
          </Link>
        </div>
      </footer>
    </div>
  );
}
