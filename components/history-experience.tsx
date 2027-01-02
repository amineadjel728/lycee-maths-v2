"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AhmedBeyArchCrown,
  FloatingMathField,
  KhatamPatternOverlay,
  LyceeEmblem,
} from "@/components/constantine-motifs";
import FloatingVisitorAi from "@/components/floating-visitor-ai";
import {
  HISTORY_ACTS,
  type HistoryAct,
  type HistoryActId,
  type HistoryStep,
} from "@/lib/history-content";
import type { Locale } from "@/lib/site-config";

type BookSpread =
  | {
      kind: "step";
      pageNumber: number;
      act: HistoryAct;
      step: HistoryStep;
      stepIndexInAct: number;
      actStepsCount: number;
    }
  | {
      kind: "finale";
      pageNumber: number;
    };

const UI_COPY = {
  ar: {
    backHome: "الرئيسية",
    memberPortal: "فضاء الأعضاء",
    coverEyebrow: "كتاب الذاكرة والعلم · قسنطينة",
    coverTitle: "من الكونية الرياضية إلى صرح الصادق حماني",
    coverSubtitle: "مخطوط تفاعلي في أربعة فصول",
    coverPrompt: "مرّر للأسفل لفتح الكتاب وتصفّح فصوله ↓",
    openBookBtn: "افتح الكتاب",
    prevPage: "الصفحة السابقة",
    nextPage: "الصفحة التالية",
    closeBook: "إغلاق الغلاف",
    pageLabel: "صفحة",
    marginaliaLabel: "هامش",
    finaleTag: "الفصل الخامس · صفحة مفتوحة",
    finaleTitle: "التكملة تُكتب اليوم… بأقلام تلاميذنا.",
    finaleBody:
      "هذه الصفحة شبه بيضاء عن قصد: كل برهان يُنجَز في القسم، كل مشروع نادٍ علمي وكل تتويج قادم سيُضيف سطراً جديداً إلى كتاب الثانوية الجهوية للرياضيات الصادق حماني.",
    finaleNote: "أول دفعة · قسنطينة 2024 – ∞",
    ctaHome: "العودة إلى الواجهة الرئيسية",
    ctaPortal: "دخول فضاء الأعضاء ←",
  },
  fr: {
    backHome: "Accueil",
    memberPortal: "Espace Membre",
    coverEyebrow: "Ouvrage de Mémoire & Sciences · Constantine",
    coverTitle: "De l’universel mathématique au Lycée Sadek Hamani",
    coverSubtitle: "Un livre interactif en quatre actes",
    coverPrompt: "Faites défiler pour ouvrir l’ouvrage et tourner les pages ↓",
    openBookBtn: "Ouvrir l’ouvrage",
    prevPage: "Page précédente",
    nextPage: "Page suivante",
    closeBook: "Refermer",
    pageLabel: "p.",
    marginaliaLabel: "En marge",
    finaleTag: "Chapitre V · Page ouverte sur l’avenir",
    finaleTitle: "La suite s’écrit aujourd’hui… par nos élèves.",
    finaleBody:
      "Cette dernière page reste volontairement presque vierge : chaque démonstration réussie, chaque projet de club et chaque future promotion viendra y inscrire la suite de l’histoire du Lycée Sadek Hamani.",
    finaleNote: "Constantine · 2024 – ∞",
    ctaHome: "Retourner à l’accueil",
    ctaPortal: "Accéder à l’Espace Membre →",
  },
  en: {
    backHome: "Home",
    memberPortal: "Member Portal",
    coverEyebrow: "Chronicle of Heritage & Science · Constantine",
    coverTitle: "From Universal Mathematics to Sadek Hamani High School",
    coverSubtitle: "An interactive book in four acts",
    coverPrompt: "Scroll down to open the book and turn each page ↓",
    openBookBtn: "Open the Book",
    prevPage: "Previous page",
    nextPage: "Next page",
    closeBook: "Close cover",
    pageLabel: "p.",
    marginaliaLabel: "Margin note",
    finaleTag: "Chapter V · An Open Page",
    finaleTitle: "The next chapter is being written today…",
    finaleBody:
      "This final folio is intentionally left open: every theorem proved in class, every student club project, and every graduating class adds new lines to the story of Sadek Hamani Regional High School.",
    finaleNote: "Constantine · 2024 – ∞",
    ctaHome: "Return to Home",
    ctaPortal: "Enter Member Portal →",
  },
} as const;

/**
 * Gravures SVG animées à l'encre au rythme exact du scroll
 */
function ActMotionStage({
  actId,
  progress,
  activeStepIndex,
  isLight,
}: {
  actId: HistoryActId;
  progress: number;
  activeStepIndex: number;
  isLight?: boolean;
}) {
  const p = Math.min(1, Math.max(0, progress));

  if (actId === "mathematiques") {
    const spiralOffset = 680 * (1 - p);
    const orbitAngle = p * 260;

    return (
      <svg viewBox="0 0 420 340" fill="none" className="h-full w-full">
        <g stroke="#38BDF8" strokeOpacity="0.14" strokeWidth="0.7">
          {[50, 110, 170, 230, 290].map((y) => (
            <line key={`mh-${y}`} x1="20" y1={y} x2="400" y2={y} />
          ))}
          {[70, 140, 210, 280, 350].map((x) => (
            <line key={`mv-${x}`} x1={x} y1="20" x2={x} y2="320" />
          ))}
        </g>

        <g stroke="#F3D689" strokeOpacity={0.25 + p * 0.55} strokeWidth="1.1">
          <rect x="65" y="65" width="290" height="180" />
          <line x1="245" y1="65" x2="245" y2="245" />
          <line x1="245" y1="176" x2="355" y2="176" />
          <line x1="288" y1="176" x2="288" y2="245" />
        </g>

        <path
          d="M65 245 A180 180 0 0 1 245 65 A110 110 0 0 1 355 175 A68 68 0 0 1 287 243 A42 42 0 0 1 245 201 A26 26 0 0 1 271 175"
          stroke="#38BDF8"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="680"
          strokeDashoffset={spiralOffset}
        />

        <g transform={`translate(210, 170) rotate(${orbitAngle})`}>
          <circle
            r="74"
            stroke="#F3D689"
            strokeOpacity={activeStepIndex >= 2 ? 0.8 : 0.25}
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
          <line
            x1="0"
            y1="0"
            x2="74"
            y2="0"
            stroke="#5EEAD4"
            strokeOpacity={activeStepIndex >= 2 ? 0.9 : 0.3}
            strokeWidth="1.4"
          />
          <circle cx="74" cy="0" r="4.5" fill="#F3D689" />
        </g>

        <text x="36" y="46" fill="#38BDF8" fillOpacity={activeStepIndex === 0 ? 1 : 0.35} fontSize="12" fontFamily="monospace">
          φ = (1 + √5) / 2
        </text>
        <text x="260" y="46" fill="#F3D689" fillOpacity={activeStepIndex === 1 ? 1 : 0.35} fontSize="12" fontFamily="monospace">
          ax² + bx + c = 0
        </text>
        <text x="36" y="305" fill="#5EEAD4" fillOpacity={activeStepIndex === 2 ? 1 : 0.35} fontSize="13" fontFamily="monospace">
          e^(iπ) + 1 = 0
        </text>
        <text x="228" y="305" fill="#FAF7F0" fillOpacity={activeStepIndex === 3 ? 1 : 0.35} fontSize="12" fontFamily="monospace">
          ∀n∈ℕ, P(n)⇒P(n+1)
        </text>
      </svg>
    );
  }

  if (actId === "constantine") {
    const cableOffset = 560 * (1 - p);
    const astrolabeRotate = p * 180;

    return (
      <svg viewBox="0 0 420 340" fill="none" className="h-full w-full">
        <g transform={`translate(210, 118) rotate(${astrolabeRotate})`}>
          <circle r="72" stroke="#F3D689" strokeOpacity={activeStepIndex === 0 ? 0.9 : 0.3} strokeWidth="1.2" />
          <circle r="52" stroke="#2DD4BF" strokeOpacity={activeStepIndex === 0 ? 0.9 : 0.3} strokeWidth="1" strokeDasharray="4 4" />
          <rect x="-36" y="-36" width="72" height="72" stroke="#F3D689" strokeOpacity="0.38" strokeWidth="0.9" />
          <rect x="-36" y="-36" width="72" height="72" transform="rotate(45)" stroke="#2DD4BF" strokeOpacity="0.45" strokeWidth="0.9" />
          <circle cx="0" cy="-72" r="3.5" fill="#F3D689" />
          <circle cx="72" cy="0" r="3" fill="#2DD4BF" />
        </g>

        <g stroke="#F3D689" strokeOpacity={activeStepIndex >= 1 ? 0.8 : 0.22} strokeWidth="1.25">
          {[80, 210, 340].map((cx) => (
            <path
              key={cx}
              d={`M${cx - 56} 296 V246 C${cx - 56} 233 ${cx - 44} 228 ${cx - 34} 231 C${cx - 34} 218 ${cx - 20} 213 ${cx - 11} 220 C${cx - 7} 211 ${cx - 3} 209 ${cx} 215 C${cx + 3} 209 ${cx + 7} 211 ${cx + 11} 220 C${cx + 20} 213 ${cx + 34} 218 ${cx + 34} 231 C${cx + 44} 228 ${cx + 56} 233 ${cx + 56} 246 V296`}
            />
          ))}
        </g>

        <g>
          <path d="M84 296 V126 H98 V296" stroke="#2DD4BF" strokeOpacity="0.65" strokeWidth="1.3" />
          <path d="M322 296 V126 H336 V296" stroke="#2DD4BF" strokeOpacity="0.65" strokeWidth="1.3" />
          <line x1="20" y1="224" x2="400" y2="224" stroke="#F3D689" strokeOpacity="0.7" strokeWidth="1.8" />
          <path
            d="M20 198 Q58 172 91 130 C138 205 174 218 210 218 C246 218 282 205 329 130 Q362 172 400 198"
            stroke="#F3D689"
            strokeWidth="2.6"
            strokeDasharray="560"
            strokeDashoffset={cableOffset}
          />
          {[120, 150, 180, 210, 240, 270, 300].map((x, idx) => {
            const norm = (x - 210) / 119;
            const y = 218 - Math.pow(norm, 2) * 84;
            return (
              <line
                key={x}
                x1={x}
                y1={y}
                x2={x}
                y2="224"
                stroke="#5EEAD4"
                strokeOpacity={p > idx * 0.12 ? 0.7 : 0.12}
                strokeWidth="1"
              />
            );
          })}
        </g>

        <text x="210" y="322" textAnchor="middle" fill="#5EEAD4" fontSize="11" fontFamily="monospace">
          y = a · cosh(x / a) · Rhumel
        </text>
      </svg>
    );
  }

  if (actId === "sadek-hamani") {
    const inkOffset = 720 * (1 - p);
    const haloRadius = 46 + p * 44;

    return (
      <svg viewBox="0 0 420 340" fill="none" className="h-full w-full">
        <circle cx="210" cy="160" r={haloRadius} fill="#F3D689" fillOpacity={0.1 + p * 0.12} />
        <circle cx="210" cy="160" r={haloRadius + 24} stroke="#F3D689" strokeOpacity="0.25" strokeDasharray="4 6" />

        <path
          d="M72 292 V136 C72 114 92 104 110 110 C112 84 140 72 162 84 C174 62 196 56 210 68 C224 56 246 62 258 84 C280 72 308 84 310 110 C328 104 348 114 348 136 V292"
          stroke="#F3D689"
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />
        <line x1="56" y1="292" x2="364" y2="292" stroke="#D97757" strokeOpacity="0.55" strokeWidth="1.2" />

        <path
          d="M44 268 C110 250 120 198 168 188 C202 180 218 206 252 196 C300 182 318 122 378 96"
          stroke="#F3D689"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="720"
          strokeDashoffset={inkOffset}
        />

        <g transform="translate(210, 174)">
          <path
            d="M0 24 C-18 14 -48 14 -66 22 V-24 C-48 -32 -18 -32 0 -20 C18 -32 48 -32 66 -24 V22 C48 14 18 14 0 24 Z"
            fill="#1D160C"
            fillOpacity="0.8"
            stroke="#F3D689"
            strokeWidth="1.5"
          />
          <line x1="0" y1="-20" x2="0" y2="24" stroke="#D97757" strokeWidth="1.2" />
          {[-8, 0, 8].map((ly, idx) => (
            <g key={ly} stroke="#F3D689" strokeOpacity={activeStepIndex >= idx ? 0.9 : 0.25} strokeWidth="1.1">
              <line x1="-52" y1={ly} x2="-14" y2={ly} />
              <line x1="14" y1={ly} x2="52" y2={ly} />
            </g>
          ))}
        </g>

        <text x="210" y="256" textAnchor="middle" fill="#F3D689" fontSize="14" fontFamily="Georgia, serif" fontStyle="italic">
          El Tarbiya wa El Taâlim
        </text>
        <text x="210" y="276" textAnchor="middle" fill="#FAF7F0" fillOpacity="0.7" fontSize="10.5" fontFamily="monospace">
          SADEK HAMANI · CONSTANTINE
        </text>
      </svg>
    );
  }

  // Acte IV : Lycée Régional
  const rayProgress = 420 * (1 - p);
  const strokeMain = isLight ? "#0B192C" : "#FAF7F0";

  return (
    <svg viewBox="0 0 420 340" fill="none" className="h-full w-full">
      {[
        { x: 52, y: 74, label: "Béjaïa" },
        { x: 112, y: 46, label: "Jijel" },
        { x: 318, y: 52, label: "Annaba" },
        { x: 372, y: 114, label: "Tébessa" },
        { x: 342, y: 240, label: "Illizi" },
        { x: 96, y: 244, label: "Biskra" },
        { x: 54, y: 162, label: "Sétif" },
      ].map((pt) => (
        <g key={pt.label}>
          <path
            d={`M${pt.x} ${pt.y} Q${(pt.x + 210) / 2} ${(pt.y + 150) / 2 - 14} 210 150`}
            stroke="#0F766E"
            strokeOpacity="0.48"
            strokeWidth="1.4"
            strokeDasharray="420"
            strokeDashoffset={rayProgress}
          />
          <circle cx={pt.x} cy={pt.y} r="3.5" fill="#C49A45" />
          <text x={pt.x} y={pt.y - 8} textAnchor="middle" fill={strokeMain} fillOpacity="0.65" fontSize="9.5" fontFamily="monospace">
            {pt.label}
          </text>
        </g>
      ))}

      <g transform={`translate(210, 150) rotate(${p * 45})`}>
        <rect x="-34" y="-34" width="68" height="68" fill="#0F766E" fillOpacity="0.14" stroke="#0F766E" strokeWidth="1.4" />
        <rect x="-34" y="-34" width="68" height="68" transform="rotate(45)" fill="#C49A45" fillOpacity="0.16" stroke="#C49A45" strokeWidth="1.4" />
      </g>
      <circle cx="210" cy="150" r="20" fill="#0B192C" stroke="#C49A45" strokeWidth="1.8" />
      <path d="M218 140H203L212 150L203 160H218" stroke="#FAF7F0" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />

      <line x1="48" y1="292" x2="372" y2="292" stroke="#0B192C" strokeOpacity="0.2" strokeWidth="2" />
      <line x1="48" y1="292" x2={48 + 324 * p} y2="292" stroke="#0F766E" strokeWidth="2.6" />
      {[
        { x: 48, yr: "Oct. 2024" },
        { x: 210, yr: "22 Wilayas" },
        { x: 372, yr: "★ N°1 Wilaya" },
      ].map((m, idx) => (
        <g key={m.yr}>
          <circle
            cx={m.x}
            cy={292}
            r={activeStepIndex >= idx ? 5.5 : 4}
            fill={activeStepIndex >= idx ? "#C49A45" : "#FAF7F0"}
            stroke="#0B192C"
            strokeWidth="1.5"
          />
          <text x={m.x} y="314" textAnchor="middle" fill="#0B192C" fontSize="10.5" fontWeight="700" fontFamily="monospace">
            {m.yr}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Gravure de la page finale ouverte sur l'avenir (Chapitre V)
 */
function FinaleQuillPlate({ progress }: { progress: number }) {
  const strokeOff = 360 * (1 - Math.min(1, progress + 0.35));
  return (
    <svg viewBox="0 0 420 340" fill="none" className="h-full w-full">
      {/* Lignes de cahier fines */}
      {[75, 110, 145, 180, 215, 250].map((y) => (
        <line key={y} x1="42" y1={y} x2="378" y2={y} stroke="#C49A45" strokeOpacity="0.22" strokeWidth="1" />
      ))}

      {/* Trajectoire d'encre dorée qui continue vers l'infini */}
      <path
        d="M58 215 C115 170 155 210 205 168 C242 136 276 168 320 120"
        stroke="#0F766E"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="360"
        strokeDashoffset={strokeOff}
      />

      {/* Plume dorée stylisée */}
      <g transform="translate(322, 118) rotate(-32)">
        <path d="M0 0 C12 -28 38 -42 58 -48 C48 -24 30 -6 0 0 Z" fill="#C49A45" fillOpacity="0.28" stroke="#C49A45" strokeWidth="1.5" />
        <line x1="0" y1="0" x2="48" y2="-40" stroke="#0B192C" strokeWidth="1.2" />
      </g>

      {/* Symbole infini discret */}
      <text x="210" y="298" textAnchor="middle" fill="#9A742B" fontSize="14" fontFamily="monospace">
        2024 ⟶ ∞
      </text>
    </svg>
  );
}

export default function HistoryExperience() {
  // Arabe en premier par défaut
  const [locale, setLocale] = useState<Locale>("ar");
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prevSpreadRef = useRef(0);

  const [openProgress, setOpenProgress] = useState(0);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [spreadProgress, setSpreadProgress] = useState(0);
  const [globalProgress, setGlobalProgress] = useState(0);
  const [turningLeaf, setTurningLeaf] = useState<"next" | "prev" | null>(null);

  const isRtl = locale === "ar";
  const ui = UI_COPY[locale];

  // Construction linéaire des 14 doubles-pages (13 jalons + 1 Chapitre V)
  const spreads: BookSpread[] = useMemo(() => {
    const list: BookSpread[] = [];
    let page = 1;
    for (const act of HISTORY_ACTS) {
      act.steps.forEach((step, idx) => {
        list.push({
          kind: "step",
          pageNumber: page++,
          act,
          step,
          stepIndexInAct: idx,
          actStepsCount: act.steps.length,
        });
      });
    }
    list.push({ kind: "finale", pageNumber: page });
    return list;
  }, []);

  const totalSpreads = spreads.length;
  const openUnits = 1.15;
  const totalUnits = openUnits + totalSpreads;

  // Mapping précis Scroll -> Ouverture 3D + Page active + Tracé d'encre
  useEffect(() => {
    let rafId = 0;

    const computeScroll = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolled = Math.min(maxScroll, Math.max(0, -rect.top));

      setGlobalProgress((scrolled / maxScroll) * 100);

      const unitPos = (scrolled / maxScroll) * totalUnits;
      if (unitPos < openUnits) {
        setOpenProgress(unitPos / openUnits);
        setSpreadIndex(0);
        setSpreadProgress(0);
      } else {
        setOpenProgress(1);
        const after = unitPos - openUnits;
        const idx = Math.min(totalSpreads - 1, Math.floor(after));
        const prog = Math.min(1, Math.max(0, after - idx));
        setSpreadIndex(idx);
        setSpreadProgress(prog);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeScroll);
    };

    computeScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [totalSpreads, totalUnits]);

  // Effet visuel de feuillet qui tourne lorsqu'on change de double-page
  useEffect(() => {
    if (openProgress < 0.98) {
      prevSpreadRef.current = spreadIndex;
      return;
    }
    if (spreadIndex !== prevSpreadRef.current) {
      setTurningLeaf(spreadIndex > prevSpreadRef.current ? "next" : "prev");
      prevSpreadRef.current = spreadIndex;
      const timer = setTimeout(() => setTurningLeaf(null), 420);
      return () => clearTimeout(timer);
    }
  }, [spreadIndex, openProgress]);

  function scrollToUnit(unitTarget: number, smooth = true) {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const targetY = trackTop + (unitTarget / totalUnits) * maxScroll;
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: smooth ? "smooth" : "auto",
    });
  }

  function jumpToSpread(idx: number) {
    const clamped = Math.min(totalSpreads - 1, Math.max(0, idx));
    scrollToUnit(openUnits + clamped + 0.35, true);
  }

  function jumpToAct(actId: HistoryActId) {
    const idx = spreads.findIndex(
      (sp) => sp.kind === "step" && sp.act.id === actId
    );
    if (idx >= 0) jumpToSpread(idx);
  }

  // Ouverture directe sur le bon chapitre via #mathematiques, #constantine, #sadek-hamani, #lycee
  useEffect(() => {
    const rawHash = window.location.hash.replace("#", "") as HistoryActId;
    if (!rawHash) return;
    const idx = spreads.findIndex(
      (sp) => sp.kind === "step" && sp.act.id === rawHash
    );
    if (idx >= 0) {
      setTimeout(() => {
        scrollToUnit(openUnits + idx + 0.35, false);
      }, 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentSpread = spreads[spreadIndex] ?? spreads[0];
  const activeAct: HistoryAct | null =
    currentSpread.kind === "step" ? currentSpread.act : null;

  const actInkProgress =
    currentSpread.kind === "step"
      ? (currentSpread.stepIndexInAct + Math.max(0.25, spreadProgress)) /
        currentSpread.actStepsCount
      : spreadProgress;

  const stageBgGradient = activeAct
    ? activeAct.stageBg
    : "from-[#0B192C] via-[#132C4A] to-[#0F4C4A]";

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

  // Géométrie 3D du livre :
  // En AR (RTL), la reliure est à DROITE -> le livre fermé se décale de +25% puis pivote vers la droite (+180°).
  // En FR/EN (LTR), la reliure est à GAUCHE -> le livre fermé se décale de -25% puis pivote vers la gauche (-180°).
  const coverAngle = isRtl ? openProgress * 180 : -openProgress * 180;
  const closedCenterShift = isRtl
    ? (1 - openProgress) * 25
    : -(1 - openProgress) * 25;
  const isBookOpen = openProgress > 0.55;

  // Texte localisé pour le spread courant
  const stepTexts =
    currentSpread.kind === "step"
      ? {
          tag:
            locale === "ar"
              ? currentSpread.act.tagAr
              : locale === "en"
              ? currentSpread.act.tagEn
              : currentSpread.act.tagFr,
          era:
            locale === "ar"
              ? currentSpread.step.eraAr
              : locale === "en"
              ? currentSpread.step.eraEn
              : currentSpread.step.eraFr,
          title:
            locale === "ar"
              ? currentSpread.step.titleAr
              : locale === "en"
              ? currentSpread.step.titleEn
              : currentSpread.step.titleFr,
          body:
            locale === "ar"
              ? currentSpread.step.bodyAr
              : locale === "en"
              ? currentSpread.step.bodyEn
              : currentSpread.step.bodyFr,
          caption:
            locale === "ar"
              ? currentSpread.step.captionAr
              : locale === "en"
              ? currentSpread.step.captionEn
              : currentSpread.step.captionFr,
          marginalia:
            locale === "ar"
              ? currentSpread.step.marginaliaAr
              : locale === "en"
              ? currentSpread.step.marginaliaEn
              : currentSpread.step.marginaliaFr,
        }
      : null;

  /* Contenu de la page Illustration (Planche gravée) */
  const renderIllustrationPage = () => {
    if (currentSpread.kind === "finale") {
      return (
        <div className="flex h-full flex-col justify-between bg-[#F6EFE0] p-5 text-[#0B192C] sm:p-7">
          <div className="overflow-hidden rounded-2xl bg-[#0B192C] px-3 pt-2.5">
            <AhmedBeyArchCrown stroke="#F3D689" accent="#14B8A6" className="h-10 w-full" />
          </div>
          <div className="my-2 flex-1">
            <FinaleQuillPlate progress={spreadProgress} />
          </div>
          <div className="flex items-center justify-between border-t border-[#C49A45]/30 pt-3 font-mono text-[11px] text-[#9A742B]">
            <span>{ui.finaleNote}</span>
            <span>
              {ui.pageLabel} {String(currentSpread.pageNumber).padStart(2, "0")} /{" "}
              {String(totalSpreads).padStart(2, "0")}
            </span>
          </div>
        </div>
      );
    }

    const act = currentSpread.act;
    const isLightPlate = act.id === "lycee";

    return (
      <div
        className={`flex h-full flex-col justify-between p-5 sm:p-7 ${act.plateBg} ${
          isLightPlate ? "text-[#0B192C]" : "text-[#FAF7F0]"
        }`}
      >
        <div className={isLightPlate ? "rounded-2xl bg-[#0B192C] px-3 pt-2" : ""}>
          <AhmedBeyArchCrown
            stroke="#F3D689"
            accent={act.accent}
            className="h-11 w-full"
          />
        </div>

        <div className="my-2 min-h-[210px] flex-1">
          <ActMotionStage
            actId={act.id}
            progress={actInkProgress}
            activeStepIndex={currentSpread.stepIndexInAct}
            isLight={isLightPlate}
          />
        </div>

        <div
          className={`border-t pt-3 ${
            isLightPlate ? "border-[#0B192C]/15" : "border-[#C49A45]/25"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              style={{ color: act.accent }}
              className="truncate font-mono text-xs font-semibold"
            >
              {currentSpread.step.formulaOrQuote}
            </span>
            <span className="shrink-0 font-mono text-[10px] opacity-65">
              {act.roman} · 0{currentSpread.stepIndexInAct + 1}/0{currentSpread.actStepsCount}
            </span>
          </div>
          <p className="mt-1 text-[11px] opacity-75">{stepTexts?.caption}</p>
        </div>
      </div>
    );
  };

  /* Contenu de la page Récit + Marginalia */
  const renderStoryPage = () => {
    if (currentSpread.kind === "finale") {
      return (
        <div className="relative flex h-full flex-col justify-between bg-[#FFFDF8] p-6 text-[#0B192C] sm:p-9">
          <div className="space-y-4">
            <span className="inline-block rounded-full border border-[#0F766E]/35 bg-[#0F766E]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              {ui.finaleTag}
            </span>

            <h2
              style={headingFontStyle}
              className={`text-2xl font-semibold text-[#0B192C] sm:text-3xl ${
                isRtl ? "leading-[1.5]" : "leading-snug"
              }`}
            >
              {ui.finaleTitle}
              <span className="ml-1.5 inline-block h-6 w-0.5 animate-pulse bg-[#C49A45] align-middle" />
            </h2>

            <p
              className={`text-sm text-[#3A475A] ${
                isRtl ? "leading-[1.9]" : "leading-relaxed"
              }`}
            >
              {ui.finaleBody}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-[#C49A45]/25 pt-5">
            <Link
              href="/"
              className="rounded-xl border border-[#0B192C]/20 bg-[#FAF7F0] px-4 py-2.5 text-xs font-semibold text-[#0B192C] transition-colors hover:border-[#C49A45]"
            >
              {ui.ctaHome}
            </Link>
            <Link
              href="/login"
              className="btn-prestige-shimmer rounded-xl bg-gradient-to-r from-[#0B192C] to-[#0F766E] px-4 py-2.5 text-xs font-semibold text-[#FAF7F0] shadow-md"
            >
              {ui.ctaPortal}
            </Link>
          </div>
        </div>
      );
    }

    const act = currentSpread.act;

    return (
      <div
        className={`relative flex h-full flex-col justify-between p-6 sm:p-9 ${act.pageBg}`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              style={{
                color: act.isLightPaper ? act.accent : act.accent,
                borderColor: `${act.accent}55`,
              }}
              className="rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
            >
              {stepTexts?.tag}
            </span>
            <span className="font-mono text-[11px] opacity-55">
              {ui.pageLabel} {String(currentSpread.pageNumber).padStart(2, "0")} /{" "}
              {String(totalSpreads).padStart(2, "0")}
            </span>
          </div>

          <p
            style={{ color: act.isLightPaper ? "#9A742B" : act.secondaryAccent }}
            className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
          >
            {stepTexts?.era}
          </p>

          <h2
            style={headingFontStyle}
            className={`mt-2.5 text-2xl font-semibold sm:text-3xl ${
              isRtl ? "leading-[1.5]" : "leading-snug"
            }`}
          >
            {stepTexts?.title}
          </h2>

          <p
            className={`mt-4 text-sm ${
              act.isLightPaper ? "text-[#3A475A]" : "text-[#FAF7F0]/82"
            } ${isRtl ? "leading-[1.95]" : "leading-relaxed"}`}
          >
            {stepTexts?.body}
          </p>
        </div>

        {/* Annotation manuscrite en marge (Marginalia) */}
        <div className="mt-5">
          <div
            className={`relative rounded-xl border-dashed border px-4 py-3 ${
              act.isLightPaper
                ? "border-[#C49A45]/60 bg-[#FAF6EC]/90 text-[#6E4F16]"
                : "border-[#F3D689]/35 bg-[#07111F]/55 text-[#F3D689]"
            }`}
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] opacity-70">
              ✦ {ui.marginaliaLabel}
            </p>
            <p
              style={headingFontStyle}
              className={`mt-1 text-sm italic ${
                isRtl ? "leading-relaxed" : "-rotate-[0.6deg]"
              }`}
            >
              {stepTexts?.marginalia}
            </p>
          </div>
        </div>
      </div>
    );
  };

  /* Couverture extérieure du livre fermé (identique Desktop & Mobile) */
  const renderFrontCoverFace = () => (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#C49A45]/75 bg-gradient-to-br from-[#081526] via-[#0D213B] to-[#0A2D33] p-6 text-center text-[#FAF7F0] shadow-[inset_0_0_40px_rgba(0,0,0,0.65)] sm:p-8">
      <KhatamPatternOverlay
        color="#C49A45"
        accentColor="#14B8A6"
        opacity={0.11}
        animated={false}
        patternId="khatam-book-cover"
      />
      {/* Cadre doré gravé */}
      <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#C49A45]/45" />

      <div className="relative z-10 pt-2">
        <AhmedBeyArchCrown stroke="#F3D689" accent="#14B8A6" className="h-14 w-full" />
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5EEAD4]">
          {ui.coverEyebrow}
        </p>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="rounded-2xl border border-[#C49A45]/60 bg-[#071220] p-3 shadow-lg">
          <LyceeEmblem className="h-12 w-12" />
        </div>
        <h1
          style={headingFontStyle}
          className={`mt-5 text-2xl font-semibold text-[#F3D689] sm:text-3xl ${
            isRtl ? "leading-[1.55]" : "leading-snug"
          }`}
        >
          {ui.coverTitle}
        </h1>
        <p className="mt-2 text-xs text-[#FAF7F0]/75">{ui.coverSubtitle}</p>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-3 pb-1">
        <button
          type="button"
          onClick={() => jumpToSpread(0)}
          className="btn-prestige-shimmer rounded-xl bg-gradient-to-r from-[#C49A45] to-[#E3BE6D] px-5 py-2 text-xs font-semibold text-[#0B192C] shadow-md"
        >
          {ui.openBookBtn}
        </button>
        <p className="font-mono text-[10px] text-[#5EEAD4]/85">{ui.coverPrompt}</p>
      </div>
    </div>
  );

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={bodyFontStyle}
      className="min-h-screen bg-[#071324] text-[#FAF7F0]"
    >
      {/* Barre de progression globale en haut */}
      <div className="fixed left-0 top-0 z-[90] h-[3px] w-full bg-transparent">
        <div
          style={{ width: `${globalProgress}%` }}
          className="h-full bg-gradient-to-r from-[#38BDF8] via-[#2DD4BF] to-[#F3D689] transition-[width] duration-150"
        />
      </div>

      {/* En-tête opaque toujours parfaitement lisible */}
      <header className="sticky top-0 z-[70] border-b border-[#C49A45]/35 bg-[#0B192C]/95 text-[#FAF7F0] shadow-[0_10px_30px_-8px_rgba(4,12,24,0.6)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-xs font-semibold text-[#E8C87D] transition-colors hover:text-white"
          >
            <LyceeEmblem className="h-8 w-8 shrink-0" />
            <span>
              {isRtl ? "→" : "←"} {ui.backHome}
            </span>
          </Link>

          {/* Raccourcis des 4 actes dans la barre */}
          <nav className="hidden items-center gap-1.5 md:flex">
            {HISTORY_ACTS.map((act) => {
              const active = isBookOpen && activeAct?.id === act.id;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => jumpToAct(act.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#C49A45] text-[#0B192C] shadow-sm"
                      : "text-[#FAF7F0]/80 hover:bg-[#142B47] hover:text-white"
                  }`}
                >
                  {act.roman}.{" "}
                  {locale === "ar"
                    ? act.shortAr
                    : locale === "en"
                    ? act.shortEn
                    : act.shortFr}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Sélecteur trilingue ع | FR | EN */}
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
              href="/login"
              className="rounded-lg bg-[#C49A45] px-3 py-1.5 text-xs font-semibold text-[#0B192C] hover:bg-[#E0B862]"
            >
              {ui.memberPortal}
            </Link>
          </div>
        </div>
      </header>

      {/* PISTE DE SCROLL DU LIVRE 3D */}
      <div
        ref={trackRef}
        style={{ height: `${Math.round((totalUnits + 1) * 100)}vh` }}
        className="relative"
      >
        {/* Scène fixe (Sticky Viewport) */}
        <div
          className={`sticky top-16 flex h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br px-4 py-4 transition-colors duration-700 sm:px-6 ${stageBgGradient}`}
        >
          <KhatamPatternOverlay
            color="#C49A45"
            accentColor={activeAct?.accent || "#14B8A6"}
            opacity={0.06}
            patternId="khatam-book-stage"
          />
          <FloatingMathField tone="dark" />

          {/* ==================== VERSION DESKTOP : VRAI LIVRE 3D OUVRANT ==================== */}
          <div
            className="relative z-10 hidden w-full max-w-5xl lg:block"
            style={{ perspective: "2200px" }}
          >
            {/* Conteneur centré qui glisse en douceur de la position fermée vers la double-page */}
            <div
              className="relative mx-auto h-[540px] w-full max-w-[960px] transition-transform duration-150 ease-out"
              style={{
                transform: `translateX(${closedCenterShift}%)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Signets dorés dépassant sur la tranche extérieure */}
              <div
                className={`absolute top-12 z-0 flex flex-col gap-2.5 transition-opacity duration-500 ${
                  isBookOpen ? "opacity-100" : "pointer-events-none opacity-0"
                } ${isRtl ? "-left-24" : "-right-24"}`}
              >
                {HISTORY_ACTS.map((act) => {
                  const isActCurrent = activeAct?.id === act.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => jumpToAct(act.id)}
                      className={`flex w-28 items-center gap-2 border border-[#C49A45]/60 px-3 py-2 text-[11px] font-semibold shadow-lg transition-all ${
                        isRtl ? "rounded-l-xl text-right" : "rounded-r-xl text-left"
                      } ${
                        isActCurrent
                          ? "bg-[#C49A45] text-[#0B192C] scale-105"
                          : "bg-[#0B192C]/95 text-[#E8C87D] hover:bg-[#142C4A]"
                      }`}
                    >
                      <span className="font-serif font-bold">{act.roman}.</span>
                      <span className="truncate">
                        {locale === "ar"
                          ? act.shortAr
                          : locale === "en"
                          ? act.shortEn
                          : act.shortFr}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Reliure / Dos de l'ouvrage */}
              <div
                className="relative grid h-full w-full grid-cols-2 rounded-2xl border border-[#C49A45]/55 bg-[#091525] p-2 shadow-[0_35px_90px_-15px_rgba(0,0,0,0.88)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Tranche des pages (effet épaisseur papier) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 left-0.5 w-1.5 rounded-l-lg bg-gradient-to-r from-[#C49A45]/40 via-[#FAF7F0]/30 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 right-0.5 w-1.5 rounded-r-lg bg-gradient-to-l from-[#C49A45]/40 via-[#FAF7F0]/30 to-transparent"
                />

                {/* MOITIÉ 1 (droite en RTL = 1re en flux RTL, gauche en LTR) */}
                <div
                  className={`relative h-full overflow-hidden border-[#C49A45]/25 transition-opacity duration-300 ${
                    isRtl ? "rounded-r-xl border-l" : "rounded-l-xl border-r"
                  } ${openProgress > 0.35 ? "opacity-100" : "opacity-0"}`}
                >
                  {renderIllustrationPage()}
                  {/* Ombre douce dans la pliure centrale */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 w-10 ${
                      isRtl
                        ? "left-0 bg-gradient-to-r from-black/35 to-transparent"
                        : "right-0 bg-gradient-to-l from-black/35 to-transparent"
                    }`}
                  />
                </div>

                {/* MOITIÉ 2 (gauche en RTL, droite en LTR) */}
                <div
                  className={`relative h-full overflow-hidden ${
                    isRtl ? "rounded-l-xl" : "rounded-r-xl"
                  }`}
                >
                  {renderStoryPage()}
                  {/* Ombre douce dans la pliure centrale */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 w-10 ${
                      isRtl
                        ? "right-0 bg-gradient-to-l from-black/35 to-transparent"
                        : "left-0 bg-gradient-to-r from-black/35 to-transparent"
                    }`}
                  />
                </div>

                {/* Feuillet subtil qui tourne lors d'un changement de page */}
                {turningLeaf && isBookOpen && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-2 z-20 w-1/2 rounded-xl bg-gradient-to-r from-[#F3D689]/25 via-[#FAF7F0]/30 to-transparent backdrop-blur-[1px] transition-all duration-300"
                    style={{
                      left: turningLeaf === "next" ? (isRtl ? "0%" : "50%") : isRtl ? "50%" : "0%",
                      transformOrigin: isRtl ? "right center" : "left center",
                      transform: `rotateY(${
                        turningLeaf === "next" ? (isRtl ? 45 : -45) : isRtl ? -45 : 45
                      }deg)`,
                    }}
                  />
                )}

                {/* COUVERTURE AVANT 3D QUI S'OUVRE AU SCROLL */}
                <div
                  className="absolute inset-y-1 z-30 w-1/2"
                  style={{
                    left: isRtl ? "0%" : "50%",
                    transformOrigin: isRtl ? "right center" : "left center",
                    transform: `rotateY(${coverAngle}deg)`,
                    transformStyle: "preserve-3d",
                    pointerEvents: openProgress < 0.4 ? "auto" : "none",
                  }}
                >
                  {/* Face extérieure de la couverture */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    {renderFrontCoverFace()}
                  </div>

                  {/* Face intérieure (page de garde zellige quand ouverte) */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-2xl border border-[#C49A45]/40 bg-[#081526]"
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      opacity: openProgress > 0.92 ? 0 : 1,
                    }}
                  >
                    <KhatamPatternOverlay
                      color="#C49A45"
                      accentColor="#14B8A6"
                      opacity={0.14}
                      animated={false}
                      patternId="khatam-endpaper"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== VERSION MOBILE / TABLETTE : FOLIO OUVRANT ==================== */}
          <div className="relative z-10 w-full max-w-md lg:hidden" style={{ perspective: "1400px" }}>
            {!isBookOpen ? (
              <div
                className="h-[520px] w-full transition-transform duration-150"
                style={{
                  transformOrigin: isRtl ? "right center" : "left center",
                  transform: `rotateY(${coverAngle * 0.45}deg)`,
                }}
              >
                {renderFrontCoverFace()}
              </div>
            ) : (
              <div className="flex max-h-[76vh] flex-col overflow-hidden rounded-2xl border border-[#C49A45]/50 bg-[#091525] shadow-2xl">
                {/* Onglets rapides mobile */}
                <div className="flex gap-1 overflow-x-auto border-b border-[#C49A45]/25 bg-[#081424] p-2">
                  {HISTORY_ACTS.map((act) => (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => jumpToAct(act.id)}
                      className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                        activeAct?.id === act.id
                          ? "bg-[#C49A45] text-[#0B192C]"
                          : "bg-[#122640] text-[#FAF7F0]/80"
                      }`}
                    >
                      {act.roman}.{" "}
                      {locale === "ar"
                        ? act.shortAr
                        : locale === "en"
                        ? act.shortEn
                        : act.shortFr}
                    </button>
                  ))}
                </div>

                {/* Illustration compacte + texte défilable si besoin */}
                <div className="overflow-y-auto">
                  <div className="h-[225px]">{renderIllustrationPage()}</div>
                  <div>{renderStoryPage()}</div>
                </div>
              </div>
            )}
          </div>

          {/* Barre de contrôle discrète sous l'ouvrage (Précédent / Points / Suivant) */}
          <div className="relative z-20 mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                spreadIndex === 0 && isBookOpen
                  ? scrollToUnit(0, true)
                  : jumpToSpread(spreadIndex - 1)
              }
              disabled={!isBookOpen}
              className="rounded-xl border border-[#C49A45]/45 bg-[#0B192C]/90 px-3.5 py-2 text-xs font-semibold text-[#F3D689] shadow-md transition-colors hover:bg-[#132B47] disabled:opacity-35"
            >
              {isRtl ? "→" : "←"}{" "}
              {spreadIndex === 0 && isBookOpen ? ui.closeBook : ui.prevPage}
            </button>

            <div className="flex items-center gap-1.5 rounded-full border border-[#C49A45]/30 bg-[#0B192C]/85 px-3 py-2">
              {spreads.map((sp, i) => (
                <button
                  key={sp.pageNumber}
                  type="button"
                  aria-label={`${ui.pageLabel} ${sp.pageNumber}`}
                  onClick={() => jumpToSpread(i)}
                  className={`h-2 rounded-full transition-all ${
                    isBookOpen && spreadIndex === i
                      ? "w-6 bg-[#F3D689]"
                      : "w-2 bg-[#FAF7F0]/30 hover:bg-[#5EEAD4]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                !isBookOpen ? jumpToSpread(0) : jumpToSpread(spreadIndex + 1)
              }
              disabled={isBookOpen && spreadIndex >= totalSpreads - 1}
              className="rounded-xl border border-[#5EEAD4]/45 bg-[#0F766E]/85 px-3.5 py-2 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#0F766E] disabled:opacity-35"
            >
              {!isBookOpen ? ui.openBookBtn : ui.nextPage} {isRtl ? "←" : "→"}
            </button>
          </div>
        </div>
      </div>

      <FloatingVisitorAi locale={locale} />
    </div>
  );
}
