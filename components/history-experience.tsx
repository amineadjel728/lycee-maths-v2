"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AhmedBeyArchCrown,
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

const ACT_INK: Record<
  HistoryActId,
  {
    primary: string;
    secondary: string;
    badgeBg: string;
    badgeText: string;
    deskGlow: string;
  }
> = {
  mathematiques: {
    primary: "#173F5F",
    secondary: "#8C6223",
    badgeBg: "bg-[#173F5F]/10 border-[#173F5F]/35",
    badgeText: "text-[#173F5F]",
    deskGlow: "from-[#1A293F]/45",
  },
  constantine: {
    primary: "#0E5A54",
    secondary: "#93542A",
    badgeBg: "bg-[#0E5A54]/10 border-[#0E5A54]/35",
    badgeText: "text-[#0E5A54]",
    deskGlow: "from-[#123836]/45",
  },
  "sadek-hamani": {
    primary: "#5C3A1B",
    secondary: "#9A6B22",
    badgeBg: "bg-[#7A4D1F]/10 border-[#8C6223]/40",
    badgeText: "text-[#6E441A]",
    deskGlow: "from-[#3B2A16]/45",
  },
  lycee: {
    primary: "#132944",
    secondary: "#0F6A62",
    badgeBg: "bg-[#132944]/10 border-[#C49A45]/50",
    badgeText: "text-[#132944]",
    deskGlow: "from-[#163447]/45",
  },
};

const UI_COPY = {
  ar: {
    backHome: "الرئيسية",
    memberPortal: "فضاء الأعضاء",
    coverEyebrow: "مخطوط الذاكرة والعلم · قسنطينة",
    coverTitle: "من الكونية الرياضية إلى صرح الصادق حماني",
    coverSubtitle: "كتاب تفاعلي في أربعة فصول",
    coverPrompt: "مرّر للأسفل لفتح الكتاب وتقليب صفحاته ↓",
    openBookBtn: "افتح الكتاب",
    prevPage: "الصفحة السابقة",
    nextPage: "الصفحة التالية",
    closeBook: "إغلاق الكتاب",
    pageLabel: "صفحة",
    plateLabel: "لوحة",
    keyFactsLabel: "معالم ومحطات أساسية",
    marginaliaLabel: "هامش المخطوط",
    finaleTag: "الفصل الخامس · صفحة مفتوحة",
    finaleTitle: "التكملة تُكتب اليوم… بأقلام تلاميذنا.",
    finaleBody:
      "هذه الصفحة شبه بيضاء عن قصد: كل برهان يُنجَز في القسم، كل مشروع نادٍ علمي، كل مشاركة في الأولمبياد وكل دفعة متخرجة ستُضيف سطراً جديداً إلى كتاب الثانوية الجهوية للرياضيات الصادق حماني.",
    finalePoints: [
      "استمرار مسار التميز في جميع المواد العشر للمنهاج الوطني.",
      "إشعاع النوادي العلمية والثقافية وتكوين جيل مبدع من الباحثين.",
      "تقاليد أكاديمية راسخة تجمع بين أصالة قسنطينة وعلوم المستقبل.",
    ],
    finaleNote: "أول دفعة · قسنطينة 2024 – ∞",
    ctaHome: "العودة إلى الرئيسية",
    ctaPortal: "دخول فضاء الأعضاء ←",
  },
  fr: {
    backHome: "Accueil",
    memberPortal: "Espace Membre",
    coverEyebrow: "Manuscrit de Mémoire & Sciences · Constantine",
    coverTitle: "De l’universel mathématique au Lycée Sadek Hamani",
    coverSubtitle: "Ouvrage interactif en quatre actes",
    coverPrompt: "Faites défiler pour ouvrir le livre et tourner les pages ↓",
    openBookBtn: "Ouvrir le livre",
    prevPage: "Page précédente",
    nextPage: "Page suivante",
    closeBook: "Refermer",
    pageLabel: "p.",
    plateLabel: "Planche",
    keyFactsLabel: "Repères & faits clés",
    marginaliaLabel: "Note en marge",
    finaleTag: "Chapitre V · Page ouverte sur l’avenir",
    finaleTitle: "La suite s’écrit aujourd’hui… par nos élèves.",
    finaleBody:
      "Cette dernière page reste volontairement ouverte : chaque démonstration réussie en classe, chaque projet de club, chaque participation aux Olympiades et chaque future promotion viendra y inscrire la suite de l’histoire du Lycée Sadek Hamani.",
    finalePoints: [
      "Poursuivre l’excellence polyvalente dans les 10 matières du programme.",
      "Faire rayonner les clubs scientifiques, culturels et technologiques.",
      "Bâtir une tradition durable entre héritage constantinois et sciences de demain.",
    ],
    finaleNote: "Constantine · 2024 – ∞",
    ctaHome: "Retour à l’accueil",
    ctaPortal: "Espace Membre →",
  },
  en: {
    backHome: "Home",
    memberPortal: "Member Portal",
    coverEyebrow: "Chronicle of Heritage & Science · Constantine",
    coverTitle: "From Universal Mathematics to Sadek Hamani High School",
    coverSubtitle: "Interactive volume in four acts",
    coverPrompt: "Scroll down to open the book and turn each page ↓",
    openBookBtn: "Open the Book",
    prevPage: "Previous page",
    nextPage: "Next page",
    closeBook: "Close cover",
    pageLabel: "p.",
    plateLabel: "Plate",
    keyFactsLabel: "Key milestones & facts",
    marginaliaLabel: "Margin note",
    finaleTag: "Chapter V · An Open Folio",
    finaleTitle: "The next chapter is being written today…",
    finaleBody:
      "This final folio is intentionally left open: every theorem proved in class, every student club project, every Olympiad journey, and every graduating class adds new lines to the chronicle of Sadek Hamani Regional High School.",
    finalePoints: [
      "Sustaining well-rounded excellence across all 10 national subjects.",
      "Growing vibrant scientific, cultural, and technological student clubs.",
      "Carrying Constantine’s scholarly heritage into tomorrow’s breakthroughs.",
    ],
    finaleNote: "Constantine · 2024 – ∞",
    ctaHome: "Return Home",
    ctaPortal: "Member Portal →",
  },
} as const;

function parchmentStyle(gutterSide: "left" | "right"): React.CSSProperties {
  const gutterGrad =
    gutterSide === "right"
      ? "linear-gradient(to left, rgba(58, 37, 15, 0.24) 0%, rgba(92, 62, 28, 0.08) 9%, rgba(255, 250, 238, 0.35) 28%, rgba(242, 229, 201, 0) 60%)"
      : "linear-gradient(to right, rgba(58, 37, 15, 0.24) 0%, rgba(92, 62, 28, 0.08) 9%, rgba(255, 250, 238, 0.35) 28%, rgba(242, 229, 201, 0) 60%)";

  return {
    backgroundColor: "#F3E7CE",
    backgroundImage: `${gutterGrad}, radial-gradient(ellipse at 50% 45%, #FAF3E3 0%, #F1E3C6 65%, #E4D0A8 100%)`,
    boxShadow: "inset 0 0 28px rgba(102, 68, 28, 0.16)",
  };
}

/**
 * Planches gravées à l'encre ancienne sur papier parchemin (page Illustration)
 */
function AntiqueEngravingPlate({
  actId,
  progress,
  activeStepIndex,
}: {
  actId: HistoryActId;
  progress: number;
  activeStepIndex: number;
}) {
  const p = Math.min(1, Math.max(0, progress));
  const ink = ACT_INK[actId];

  if (actId === "mathematiques") {
    const spiralOffset = 680 * (1 - p);
    const orbitAngle = p * 220;

    return (
      <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
        <rect x="14" y="14" width="392" height="302" stroke="#8C6223" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="19" y="19" width="382" height="292" stroke="#8C6223" strokeOpacity="0.25" strokeWidth="0.7" />

        <g stroke={ink.primary} strokeOpacity="0.12" strokeWidth="0.7">
          {[65, 125, 185, 245].map((y) => (
            <line key={`mh-${y}`} x1="28" y1={y} x2="392" y2={y} />
          ))}
          {[80, 150, 220, 290, 360].map((x) => (
            <line key={`mv-${x}`} x1={x} y1="28" x2={x} y2="302" />
          ))}
        </g>

        <g stroke="#8C6223" strokeOpacity={0.35 + p * 0.45} strokeWidth="1.2">
          <rect x="65" y="62" width="290" height="180" />
          <line x1="245" y1="62" x2="245" y2="242" />
          <line x1="245" y1="173" x2="355" y2="173" />
          <line x1="288" y1="173" x2="288" y2="242" />
        </g>

        <path
          d="M65 242 A180 180 0 0 1 245 62 A110 110 0 0 1 355 172 A68 68 0 0 1 287 240 A42 42 0 0 1 245 198 A26 26 0 0 1 271 172"
          stroke={ink.primary}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="680"
          strokeDashoffset={spiralOffset}
        />

        <g transform={`translate(210, 166) rotate(${orbitAngle})`}>
          <circle
            r="72"
            stroke="#8C6223"
            strokeOpacity={activeStepIndex >= 2 ? 0.7 : 0.25}
            strokeWidth="1.15"
            strokeDasharray="4 4"
          />
          <line
            x1="0"
            y1="0"
            x2="72"
            y2="0"
            stroke={ink.primary}
            strokeOpacity={activeStepIndex >= 2 ? 0.85 : 0.25}
            strokeWidth="1.3"
          />
          <circle cx="72" cy="0" r="4" fill="#8C6223" />
        </g>

        <text x="36" y="45" fill={ink.primary} fillOpacity={activeStepIndex === 0 ? 1 : 0.35} fontSize="11.5" fontFamily="monospace">
          φ = (1 + √5) / 2
        </text>
        <text x="262" y="45" fill="#8C6223" fillOpacity={activeStepIndex === 1 ? 1 : 0.35} fontSize="11.5" fontFamily="monospace">
          ax² + bx + c = 0
        </text>
        <text x="36" y="294" fill={ink.primary} fillOpacity={activeStepIndex === 2 ? 1 : 0.35} fontSize="12" fontFamily="monospace">
          e^(iπ) + 1 = 0
        </text>
        <text x="228" y="294" fill="#4A3520" fillOpacity={activeStepIndex === 3 ? 1 : 0.35} fontSize="11.5" fontFamily="monospace">
          ∀n∈ℕ, P(n)⇒P(n+1)
        </text>
      </svg>
    );
  }

  if (actId === "constantine") {
    const cableOffset = 560 * (1 - p);
    const astrolabeRotate = p * 160;

    return (
      <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
        <rect x="14" y="14" width="392" height="302" stroke="#8C6223" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="19" y="19" width="382" height="292" stroke="#0E5A54" strokeOpacity="0.22" strokeWidth="0.7" />

        <g transform={`translate(210, 114) rotate(${astrolabeRotate})`}>
          <circle r="68" stroke="#8C6223" strokeOpacity={activeStepIndex === 0 ? 0.9 : 0.3} strokeWidth="1.2" />
          <circle r="49" stroke={ink.primary} strokeOpacity={activeStepIndex === 0 ? 0.9 : 0.3} strokeWidth="1" strokeDasharray="4 4" />
          <rect x="-34" y="-34" width="68" height="68" stroke="#8C6223" strokeOpacity="0.42" strokeWidth="0.9" />
          <rect x="-34" y="-34" width="68" height="68" transform="rotate(45)" stroke={ink.primary} strokeOpacity="0.45" strokeWidth="0.9" />
          <circle cx="0" cy="-68" r="3.5" fill="#8C6223" />
          <circle cx="68" cy="0" r="3" fill={ink.primary} />
        </g>

        <g stroke="#8C6223" strokeOpacity={activeStepIndex >= 1 ? 0.78 : 0.22} strokeWidth="1.25">
          {[82, 210, 338].map((cx) => (
            <path
              key={cx}
              d={`M${cx - 54} 288 V240 C${cx - 54} 228 ${cx - 42} 223 ${cx - 33} 226 C${cx - 33} 214 ${cx - 19} 209 ${cx - 10} 215 C${cx - 6} 207 ${cx - 3} 205 ${cx} 211 C${cx + 3} 205 ${cx + 6} 207 ${cx + 10} 215 C${cx + 19} 209 ${cx + 33} 214 ${cx + 33} 226 C${cx + 42} 223 ${cx + 54} 228 ${cx + 54} 240 V288`}
            />
          ))}
        </g>

        <g>
          <path d="M84 288 V124 H98 V288" stroke={ink.primary} strokeOpacity="0.7" strokeWidth="1.3" />
          <path d="M322 288 V124 H336 V288" stroke={ink.primary} strokeOpacity="0.7" strokeWidth="1.3" />
          <line x1="28" y1="220" x2="392" y2="220" stroke="#5C3A1B" strokeOpacity="0.75" strokeWidth="1.7" />
          <path
            d="M28 196 Q62 172 91 128 C138 202 174 214 210 214 C246 214 282 202 329 128 Q358 172 392 196"
            stroke={ink.primary}
            strokeWidth="2.4"
            strokeDasharray="560"
            strokeDashoffset={cableOffset}
          />
          {[120, 150, 180, 210, 240, 270, 300].map((x, idx) => {
            const norm = (x - 210) / 119;
            const y = 214 - Math.pow(norm, 2) * 82;
            return (
              <line
                key={x}
                x1={x}
                y1={y}
                x2={x}
                y2="220"
                stroke="#8C6223"
                strokeOpacity={p > idx * 0.12 ? 0.72 : 0.15}
                strokeWidth="1"
              />
            );
          })}
        </g>

        <text x="210" y="307" textAnchor="middle" fill={ink.primary} fontSize="10.5" fontFamily="monospace">
          y = a · cosh(x / a) · Rhumel · Constantine
        </text>
      </svg>
    );
  }

  if (actId === "sadek-hamani") {
    const inkOffset = 720 * (1 - p);
    const haloRadius = 46 + p * 42;

    return (
      <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
        <rect x="14" y="14" width="392" height="302" stroke="#8C6223" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="19" y="19" width="382" height="292" stroke="#8C6223" strokeOpacity="0.25" strokeWidth="0.7" />

        <circle cx="210" cy="156" r={haloRadius} fill="#C49A45" fillOpacity={0.09 + p * 0.1} />
        <circle cx="210" cy="156" r={haloRadius + 22} stroke="#8C6223" strokeOpacity="0.28" strokeDasharray="4 6" />

        <path
          d="M74 282 V134 C74 114 92 104 110 110 C112 86 140 74 162 86 C174 64 196 58 210 70 C224 58 246 64 258 86 C280 74 308 86 310 110 C328 104 346 114 346 134 V282"
          stroke="#7A4D1F"
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />
        <line x1="58" y1="282" x2="362" y2="282" stroke="#8C6223" strokeOpacity="0.55" strokeWidth="1.2" />

        <path
          d="M46 258 C110 242 120 194 168 184 C202 176 218 202 252 192 C300 178 318 122 374 96"
          stroke="#8C6223"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="720"
          strokeDashoffset={inkOffset}
        />

        <g transform="translate(210, 170)">
          <path
            d="M0 24 C-18 14 -48 14 -66 22 V-24 C-48 -32 -18 -32 0 -20 C18 -32 48 -32 66 -24 V22 C48 14 18 14 0 24 Z"
            fill="#F7EFE0"
            stroke="#5C3A1B"
            strokeWidth="1.5"
          />
          <line x1="0" y1="-20" x2="0" y2="24" stroke="#8C6223" strokeWidth="1.2" />
          {[-8, 0, 8].map((ly, idx) => (
            <g key={ly} stroke="#5C3A1B" strokeOpacity={activeStepIndex >= idx ? 0.85 : 0.25} strokeWidth="1.1">
              <line x1="-50" y1={ly} x2="-14" y2={ly} />
              <line x1="14" y1={ly} x2="50" y2={ly} />
            </g>
          ))}
        </g>

        <text x="210" y="250" textAnchor="middle" fill="#5C3A1B" fontSize="14.5" fontFamily="Georgia, serif" fontStyle="italic">
          El Tarbiya wa El Taâlim
        </text>
        <text x="210" y="270" textAnchor="middle" fill="#8C6223" fontSize="10" fontFamily="monospace">
          SADEK HAMANI · CONSTANTINE
        </text>
      </svg>
    );
  }

  // Acte IV : Lycée Régional
  const rayProgress = 420 * (1 - p);

  return (
    <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
      <rect x="14" y="14" width="392" height="302" stroke="#8C6223" strokeOpacity="0.48" strokeWidth="1" />
      <rect x="19" y="19" width="382" height="292" stroke="#132944" strokeOpacity="0.22" strokeWidth="0.7" />

      {[
        { x: 58, y: 74, label: "Béjaïa" },
        { x: 118, y: 48, label: "Jijel" },
        { x: 312, y: 52, label: "Annaba" },
        { x: 364, y: 114, label: "Tébessa" },
        { x: 336, y: 234, label: "Illizi" },
        { x: 96, y: 238, label: "Biskra" },
        { x: 58, y: 158, label: "Sétif" },
      ].map((pt) => (
        <g key={pt.label}>
          <path
            d={`M${pt.x} ${pt.y} Q${(pt.x + 210) / 2} ${(pt.y + 148) / 2 - 14} 210 148`}
            stroke="#0F6A62"
            strokeOpacity="0.52"
            strokeWidth="1.35"
            strokeDasharray="420"
            strokeDashoffset={rayProgress}
          />
          <circle cx={pt.x} cy={pt.y} r="3.5" fill="#9A6B22" />
          <text x={pt.x} y={pt.y - 8} textAnchor="middle" fill="#2B1C0E" fillOpacity="0.75" fontSize="9.5" fontFamily="monospace">
            {pt.label}
          </text>
        </g>
      ))}

      <g transform={`translate(210, 148) rotate(${p * 45})`}>
        <rect x="-32" y="-32" width="64" height="64" fill="#0F6A62" fillOpacity="0.12" stroke="#0F6A62" strokeWidth="1.4" />
        <rect x="-32" y="-32" width="64" height="64" transform="rotate(45)" fill="#C49A45" fillOpacity="0.14" stroke="#8C6223" strokeWidth="1.4" />
      </g>
      <circle cx="210" cy="148" r="19" fill="#0B192C" stroke="#C49A45" strokeWidth="1.8" />
      <path d="M218 139H203L212 148L203 157H218" stroke="#FAF3E3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <line x1="50" y1="282" x2="370" y2="282" stroke="#5C3A1B" strokeOpacity="0.22" strokeWidth="2" />
      <line x1="50" y1="282" x2={50 + 320 * p} y2="282" stroke="#0F6A62" strokeWidth="2.4" />
      {[
        { x: 50, yr: "Oct. 2024" },
        { x: 210, yr: "22 Wilayas" },
        { x: 370, yr: "★ N°1 Wilaya" },
      ].map((m, idx) => (
        <g key={m.yr}>
          <circle
            cx={m.x}
            cy={282}
            r={activeStepIndex >= idx ? 5.5 : 4}
            fill={activeStepIndex >= idx ? "#C49A45" : "#FAF3E3"}
            stroke="#132944"
            strokeWidth="1.5"
          />
          <text x={m.x} y="303" textAnchor="middle" fill="#132944" fontSize="10" fontWeight="700" fontFamily="monospace">
            {m.yr}
          </text>
        </g>
      ))}
    </svg>
  );
}

function FinaleAntiquePlate({ progress }: { progress: number }) {
  const strokeOff = 360 * (1 - Math.min(1, progress + 0.35));
  return (
    <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
      <rect x="14" y="14" width="392" height="302" stroke="#8C6223" strokeOpacity="0.48" strokeWidth="1" />
      <rect x="19" y="19" width="382" height="292" stroke="#8C6223" strokeOpacity="0.22" strokeWidth="0.7" />
      {[75, 110, 145, 180, 215, 250].map((y) => (
        <line key={y} x1="44" y1={y} x2="376" y2={y} stroke="#8C6223" strokeOpacity="0.22" strokeWidth="1" />
      ))}
      <path
        d="M60 212 C115 168 156 206 205 166 C242 134 276 164 320 118"
        stroke="#0F6A62"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeDasharray="360"
        strokeDashoffset={strokeOff}
      />
      <text x="210" y="294" textAnchor="middle" fill="#7A4D1F" fontSize="13.5" fontFamily="monospace">
        CONSTANTINE · 2024 ⟶ ∞
      </text>
    </svg>
  );
}

export default function HistoryExperience() {
  const [locale, setLocale] = useState<Locale>("ar");
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [openProgress, setOpenProgress] = useState(0);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [spreadUnit, setSpreadUnit] = useState(0);
  const [globalProgress, setGlobalProgress] = useState(0);

  const isRtl = locale === "ar";
  const ui = UI_COPY[locale];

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
  const openUnits = 0.8;
  const readRatio = 0.56; // 0..0.56 = lecture confortable ; 0.56..1 = tournage 3D fluide
  const totalUnits = openUnits + totalSpreads;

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
        setSpreadUnit(0);
      } else {
        setOpenProgress(1);
        const after = unitPos - openUnits;
        const idx = Math.min(totalSpreads - 1, Math.floor(after));
        const frac = Math.min(1, Math.max(0, after - idx));
        setSpreadIndex(idx);
        setSpreadUnit(frac);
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
    scrollToUnit(openUnits + clamped + 0.42, true);
  }

  function jumpToAct(actId: HistoryActId) {
    const idx = spreads.findIndex(
      (sp) => sp.kind === "step" && sp.act.id === actId
    );
    if (idx >= 0) jumpToSpread(idx);
  }

  useEffect(() => {
    const rawHash = window.location.hash.replace("#", "") as HistoryActId;
    if (!rawHash) return;
    const idx = spreads.findIndex(
      (sp) => sp.kind === "step" && sp.act.id === rawHash
    );
    if (idx >= 0) {
      setTimeout(() => {
        scrollToUnit(openUnits + idx + 0.42, false);
      }, 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentSpread = spreads[spreadIndex] ?? spreads[0];
  const nextSpread =
    spreadIndex < totalSpreads - 1 ? spreads[spreadIndex + 1] : null;

  const plateProgress =
    openProgress < 1
      ? 0
      : spreadIndex === totalSpreads - 1
      ? Math.min(1, spreadUnit / 0.75)
      : Math.min(1, spreadUnit / readRatio);

  const rawTurn =
    openProgress < 1 || !nextSpread
      ? 0
      : Math.min(1, Math.max(0, (spreadUnit - readRatio) / (1 - readRatio)));

  const turnProgress =
    rawTurn < 0.5
      ? 2 * rawTurn * rawTurn
      : 1 - Math.pow(-2 * rawTurn + 2, 2) / 2;

  const easedOpen =
    openProgress < 0.5
      ? 2 * openProgress * openProgress
      : 1 - Math.pow(-2 * openProgress + 2, 2) / 2;

  const visualSpread = turnProgress > 0.5 && nextSpread ? nextSpread : currentSpread;
  const activeAct: HistoryAct | null =
    visualSpread.kind === "step" ? visualSpread.act : null;

  const deskGlowClass = activeAct
    ? ACT_INK[activeAct.id].deskGlow
    : "from-[#1A2D42]/45";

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

  const coverAngle = isRtl ? easedOpen * 180 : -easedOpen * 180;
  const closedCenterShift = isRtl
    ? (1 - easedOpen) * 25
    : -(1 - easedOpen) * 25;
  const leafAngle = isRtl ? turnProgress * 180 : -turnProgress * 180;
  const flipShadowStrength = Math.sin(turnProgress * Math.PI) * 0.36;
  const isBookOpen = openProgress > 0.55;

  const ratioRead = spreadIndex / Math.max(1, totalSpreads - 1);
  const leftStackPx = isRtl
    ? Math.round(14 - ratioRead * 9)
    : Math.round(5 + ratioRead * 9);
  const rightStackPx = isRtl
    ? Math.round(5 + ratioRead * 9)
    : Math.round(14 - ratioRead * 9);

  function getActInkProgress(spread: BookSpread, localP: number) {
    if (spread.kind !== "step") return localP;
    return (
      (spread.stepIndexInAct + Math.max(0.3, localP)) / spread.actStepsCount
    );
  }

  /* Page Illustration (Parchemin + Planche gravée) */
  function renderIllustrationPage(
    spread: BookSpread,
    localP: number,
    gutterSide: "left" | "right"
  ) {
    if (spread.kind === "finale") {
      return (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          style={parchmentStyle(gutterSide)}
          className="relative flex h-full w-full flex-col justify-between p-5 text-[#231A11] sm:p-6"
        >
          <div className="flex items-center justify-between border-b border-[#8C6223]/30 pb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A531E]">
            <span>{ui.plateLabel} V</span>
            <span>2024 – ∞</span>
          </div>

          <div className="my-2 flex-1">
            <FinaleAntiquePlate progress={localP} />
          </div>

          <div className="flex items-center justify-between border-t border-[#8C6223]/30 pt-2.5 font-mono text-[10.5px] text-[#7A531E]">
            <span>{ui.finaleNote}</span>
            <span>
              {ui.pageLabel} {String(spread.pageNumber).padStart(2, "0")} /{" "}
              {String(totalSpreads).padStart(2, "0")}
            </span>
          </div>
        </div>
      );
    }

    const act = spread.act;
    const ink = ACT_INK[act.id];
    const caption =
      locale === "ar"
        ? spread.step.captionAr
        : locale === "en"
        ? spread.step.captionEn
        : spread.step.captionFr;

    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        style={parchmentStyle(gutterSide)}
        className="relative flex h-full w-full flex-col justify-between p-5 text-[#231A11] sm:p-6"
      >
        <div className="flex items-center justify-between border-b border-[#8C6223]/30 pb-2">
          <span
            style={{ color: ink.primary }}
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            {ui.plateLabel} {act.roman} · 0{spread.stepIndexInAct + 1}
          </span>
          <span className="font-mono text-[10px] text-[#7A531E]">
            {spread.step.formulaOrQuote}
          </span>
        </div>

        <div className="my-2 min-h-[210px] flex-1">
          <AntiqueEngravingPlate
            actId={act.id}
            progress={getActInkProgress(spread, localP)}
            activeStepIndex={spread.stepIndexInAct}
          />
        </div>

        <div className="border-t border-[#8C6223]/30 pt-2.5">
          <p className="text-[11px] italic text-[#4A3724]">{caption}</p>
        </div>
      </div>
    );
  }

  /* Page d'Écriture riche en informations (sans stylet) */
  function renderStoryPage(
    spread: BookSpread,
    gutterSide: "left" | "right"
  ) {
    if (spread.kind === "finale") {
      return (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          style={parchmentStyle(gutterSide)}
          className="relative flex h-full w-full flex-col justify-between overflow-y-auto p-6 text-[#231A11] sm:p-7"
        >
          <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#8C6223]/25" />

          <div className="relative z-10">
            <span className="inline-block rounded-full border border-[#0E5A54]/35 bg-[#0E5A54]/10 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#0E5A54]">
              {ui.finaleTag}
            </span>

            <h2
              style={headingFontStyle}
              className={`mt-3 text-2xl font-semibold text-[#1E160E] sm:text-3xl ${
                isRtl ? "leading-[1.5]" : "leading-snug"
              }`}
            >
              {ui.finaleTitle}
              <span className="ml-1.5 inline-block h-6 w-0.5 animate-pulse bg-[#8C6223] align-middle" />
            </h2>

            <p
              className={`mt-3 text-xs text-[#3D2E1F] sm:text-sm ${
                isRtl ? "leading-[1.85]" : "leading-relaxed"
              }`}
            >
              {ui.finaleBody}
            </p>

            <div className="mt-4 rounded-xl border border-[#8C6223]/30 bg-[#EFE2C6]/65 p-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#0E5A54]">
                ✦ {ui.keyFactsLabel}
              </p>
              <ul className="mt-2.5 space-y-2 text-xs text-[#342619]">
                {ui.finalePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 leading-relaxed">
                    <span className="mt-0.5 shrink-0 text-[#8C6223]">◆</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative z-10 mt-4 flex flex-wrap gap-3 border-t border-[#8C6223]/30 pt-4">
            <Link
              href="/"
              className="rounded-xl border border-[#8C6223]/45 bg-[#FAF3E3] px-4 py-2 text-xs font-semibold text-[#231A11] transition-colors hover:border-[#0B192C]"
            >
              {ui.ctaHome}
            </Link>
            <Link
              href="/login"
              className="btn-prestige-shimmer rounded-xl bg-gradient-to-r from-[#0B192C] to-[#0F6A62] px-4 py-2 text-xs font-semibold text-[#FAF3E3] shadow-md"
            >
              {ui.ctaPortal}
            </Link>
          </div>
        </div>
      );
    }

    const act = spread.act;
    const ink = ACT_INK[act.id];
    const tag =
      locale === "ar" ? act.tagAr : locale === "en" ? act.tagEn : act.tagFr;
    const era =
      locale === "ar"
        ? spread.step.eraAr
        : locale === "en"
        ? spread.step.eraEn
        : spread.step.eraFr;
    const title =
      locale === "ar"
        ? spread.step.titleAr
        : locale === "en"
        ? spread.step.titleEn
        : spread.step.titleFr;
    const body =
      locale === "ar"
        ? spread.step.bodyAr
        : locale === "en"
        ? spread.step.bodyEn
        : spread.step.bodyFr;
    const highlights =
      locale === "ar"
        ? spread.step.highlightsAr
        : locale === "en"
        ? spread.step.highlightsEn
        : spread.step.highlightsFr;
    const marginalia =
      locale === "ar"
        ? spread.step.marginaliaAr
        : locale === "en"
        ? spread.step.marginaliaEn
        : spread.step.marginaliaFr;

    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        style={parchmentStyle(gutterSide)}
        className="relative flex h-full w-full flex-col justify-between overflow-y-auto p-5 text-[#231A11] sm:p-7"
      >
        {/* Filet d'encadrement d'ouvrage ancien */}
        <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#8C6223]/25" />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${ink.badgeBg} ${ink.badgeText}`}
            >
              {tag}
            </span>
            <span className="font-mono text-[10.5px] text-[#7A531E]">
              {ui.pageLabel} {String(spread.pageNumber).padStart(2, "0")} /{" "}
              {String(totalSpreads).padStart(2, "0")}
            </span>
          </div>

          <p
            style={{ color: ink.secondary }}
            className="mt-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]"
          >
            {era}
          </p>

          <h2
            style={{ ...headingFontStyle, color: "#1C140C" }}
            className={`mt-1 text-xl font-semibold sm:text-2xl ${
              isRtl ? "leading-[1.45]" : "leading-snug"
            }`}
          >
            {title}
          </h2>

          <p
            className={`mt-2.5 text-xs text-[#382A1D] sm:text-[13px] ${
              isRtl ? "leading-[1.85]" : "leading-relaxed"
            }`}
          >
            {body}
          </p>

          {/* Encadré Repères & Faits clés (remplace l'ancien stylet) */}
          <div className="mt-3.5 rounded-xl border border-[#8C6223]/30 bg-[#EFE2C6]/70 px-3.5 py-3 shadow-inner">
            <p
              style={{ color: ink.primary }}
              className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.15em]"
            >
              ✦ {ui.keyFactsLabel}
            </p>
            <ul className="mt-2 space-y-1.5 text-[11.5px] text-[#35271A] sm:text-xs">
              {highlights.map((item) => (
                <li
                  key={item}
                  className={`flex items-start gap-2 ${
                    isRtl ? "leading-[1.65]" : "leading-snug"
                  }`}
                >
                  <span
                    style={{ color: ink.secondary }}
                    className="mt-0.5 shrink-0 text-[10px]"
                  >
                    ◆
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Annotation manuscrite en marge */}
        <div className="relative z-10 mt-3">
          <div className="rounded-lg border border-dashed border-[#8C6223]/50 bg-[#EAE0C8]/75 px-3 py-2 text-[#5B3D1A]">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8C6223]">
              ✦ {ui.marginaliaLabel}
            </p>
            <p
              style={headingFontStyle}
              className={`mt-0.5 text-xs italic sm:text-[13px] ${
                isRtl ? "leading-relaxed" : "-rotate-[0.4deg]"
              }`}
            >
              {marginalia}
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* Couverture extérieure : Vieux cuir bleu nuit gaufré à l'or + coins laiton */
  function renderLeatherFrontCover() {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border-2 border-[#B38836] bg-gradient-to-br from-[#0E1B2E] via-[#132238] to-[#0B1626] p-6 text-center text-[#F5ECD8] shadow-[inset_0_0_50px_rgba(0,0,0,0.75)] sm:p-8"
      >
        <KhatamPatternOverlay
          color="#C49A45"
          accentColor="#14B8A6"
          opacity={0.09}
          animated={false}
          patternId="khatam-leather-cover"
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 w-7 ${
            isRtl
              ? "right-0 border-l border-[#C49A45]/35 bg-gradient-to-l from-black/55 via-[#1C2F4A]/45 to-transparent"
              : "left-0 border-r border-[#C49A45]/35 bg-gradient-to-r from-black/55 via-[#1C2F4A]/45 to-transparent"
          }`}
        />

        <div className="pointer-events-none absolute inset-3.5 rounded-lg border border-[#C49A45]/60" />
        <div className="pointer-events-none absolute inset-5 rounded-md border border-[#C49A45]/30" />

        <span className="pointer-events-none absolute left-2 top-2 h-6 w-6 rounded-tl-md border-l-2 border-t-2 border-[#DFB965]" />
        <span className="pointer-events-none absolute right-2 top-2 h-6 w-6 rounded-tr-md border-r-2 border-t-2 border-[#DFB965]" />
        <span className="pointer-events-none absolute bottom-2 left-2 h-6 w-6 rounded-bl-md border-b-2 border-l-2 border-[#DFB965]" />
        <span className="pointer-events-none absolute bottom-2 right-2 h-6 w-6 rounded-br-md border-b-2 border-r-2 border-[#DFB965]" />

        <div className="relative z-10 pt-2">
          <AhmedBeyArchCrown stroke="#E8C87D" accent="#2DD4BF" className="h-12 w-full" />
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5EEAD4]">
            {ui.coverEyebrow}
          </p>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="rounded-2xl border border-[#C49A45]/70 bg-[#081322] p-3 shadow-[0_10px_28px_rgba(0,0,0,0.6)]">
            <LyceeEmblem className="h-12 w-12" />
          </div>
          <h1
            style={headingFontStyle}
            className={`mt-5 text-2xl font-semibold text-[#F1D285] sm:text-3xl ${
              isRtl ? "leading-[1.55]" : "leading-snug"
            }`}
          >
            {ui.coverTitle}
          </h1>
          <p className="mt-2 text-xs text-[#F5ECD8]/75">{ui.coverSubtitle}</p>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-2.5 pb-1">
          <button
            type="button"
            onClick={() => jumpToSpread(0)}
            className="btn-prestige-shimmer rounded-xl bg-gradient-to-r from-[#C49A45] to-[#E2BC6B] px-5 py-2 text-xs font-semibold text-[#0B192C] shadow-md"
          >
            {ui.openBookBtn}
          </button>
          <p className="font-mono text-[10px] text-[#E8C87D]/85">{ui.coverPrompt}</p>
        </div>
      </div>
    );
  }

  const verticalPaperEdgeStyle: React.CSSProperties = {
    backgroundImage:
      "repeating-linear-gradient(to right, #EDE0C2 0px, #EDE0C2 1.5px, #B89D72 1.5px, #B89D72 2.5px)",
  };
  const horizontalPaperEdgeStyle: React.CSSProperties = {
    backgroundImage:
      "repeating-linear-gradient(to bottom, #EAE0C5 0px, #EAE0C5 1.5px, #B09265 1.5px, #B09265 2.5px)",
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={bodyFontStyle}
      className="min-h-screen bg-[#07111F] text-[#FAF7F0]"
    >
      {/* Barre de progression en haut */}
      <div className="fixed left-0 top-0 z-[90] h-[3px] w-full bg-transparent">
        <div
          style={{ width: `${globalProgress}%` }}
          className="h-full bg-gradient-to-r from-[#14B8A6] via-[#E8C87D] to-[#C49A45] transition-[width] duration-150"
        />
      </div>

      {/* En-tête opaque toujours parfaitement lisible */}
      <header className="sticky top-0 z-[70] border-b border-[#C49A45]/35 bg-[#0B192C]/95 text-[#FAF7F0] shadow-[0_10px_30px_-8px_rgba(4,12,24,0.65)] backdrop-blur-xl">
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

      {/* PISTE DE SCROLL */}
      <div
        ref={trackRef}
        style={{ height: `${Math.round((totalUnits + 0.6) * 85)}vh` }}
        className="relative"
      >
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden bg-[#081220] px-4 py-4 sm:px-6">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,var(--tw-gradient-from),transparent_72%)] transition-colors duration-700 ${deskGlowClass}`}
          />
          <KhatamPatternOverlay
            color="#C49A45"
            accentColor="#14B8A6"
            opacity={0.045}
            animated={false}
            patternId="khatam-study-desk"
          />

          {/* ==================== DESKTOP : LIVRE ANCIEN EN 3D ==================== */}
          <div
            dir="ltr"
            className="relative z-10 hidden w-full max-w-5xl lg:block"
            style={{ perspective: "2400px" }}
          >
            <div
              className="relative mx-auto h-[575px] w-full max-w-[980px]"
              style={{
                transform: `translateX(${closedCenterShift}%) rotateX(5deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Ombre portée douce sous le livre */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-7 rounded-[50%] bg-black/70 blur-2xl transition-all duration-300"
                style={{
                  left:
                    openProgress < 0.35
                      ? isRtl
                        ? "4%"
                        : "48%"
                      : "3%",
                  right:
                    openProgress < 0.35
                      ? isRtl
                        ? "48%"
                        : "4%"
                      : "3%",
                  height: "44px",
                }}
              />

              {/* Signets latéraux */}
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
                      className={`flex w-28 items-center gap-2 border border-[#B38836]/75 px-3 py-2 text-[11px] font-semibold shadow-lg transition-all ${
                        isRtl
                          ? "flex-row-reverse rounded-l-xl text-right"
                          : "rounded-r-xl text-left"
                      } ${
                        isActCurrent
                          ? "scale-105 bg-[#C49A45] text-[#0B192C]"
                          : "bg-[#122036] text-[#E8C87D] hover:bg-[#1B3152]"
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

              {/* Châssis du livre 3D */}
              <div
                className="relative h-full w-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Plat cuir + tranche gauche */}
                {(isRtl || openProgress > 0.5) && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-l-2xl border-y-2 border-l-2 border-[#B38836]/80 bg-[#0E1A2C] shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
                    style={{ transform: "translateZ(-4px)" }}
                  >
                    <div
                      style={{
                        ...verticalPaperEdgeStyle,
                        width: `${leftStackPx}px`,
                      }}
                      className="absolute bottom-3 left-2 top-3 rounded-l-sm border-y border-l border-[#9A7A4C]/70 shadow-inner"
                    />
                    <div
                      style={horizontalPaperEdgeStyle}
                      className="absolute bottom-1 left-3 right-0 h-2.5 rounded-bl-sm border-b border-l border-[#9A7A4C]/65"
                    />
                  </div>
                )}

                {/* Plat cuir + tranche droite */}
                {(!isRtl || openProgress > 0.5) && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-1/2 rounded-r-2xl border-y-2 border-r-2 border-[#B38836]/80 bg-[#0E1A2C] shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
                    style={{ transform: "translateZ(-4px)" }}
                  >
                    <div
                      style={{
                        ...verticalPaperEdgeStyle,
                        width: `${rightStackPx}px`,
                      }}
                      className="absolute bottom-3 right-2 top-3 rounded-r-sm border-y border-r border-[#9A7A4C]/70 shadow-inner"
                    />
                    <div
                      style={horizontalPaperEdgeStyle}
                      className="absolute bottom-1 left-0 right-3 h-2.5 rounded-br-sm border-b border-r border-[#9A7A4C]/65"
                    />
                  </div>
                )}

                {/* Dos cuir central */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-5 -translate-x-1/2 bg-gradient-to-r from-[#091220] via-[#1C2F4A] to-[#091220] shadow-[inset_0_0_10px_rgba(0,0,0,0.85)]"
                  style={{ transform: "translateZ(-2px)" }}
                />

                {/* MOITIÉ GAUCHE STATIQUE */}
                {((isRtl && openProgress > 0.04) || (!isRtl && openProgress >= 1)) && (
                  <div
                    className="absolute bottom-3.5 left-3.5 top-3 w-[calc(50%-14px)] overflow-hidden rounded-l-md border-y border-l border-[#C5AF87]"
                    style={{ transform: "translateZ(0px)" }}
                  >
                    {isRtl ? (
                      openProgress < 1 ? (
                        renderStoryPage(spreads[0], "right")
                      ) : !nextSpread ? (
                        renderStoryPage(currentSpread, "right")
                      ) : turnProgress > 0.005 ? (
                        renderStoryPage(nextSpread, "right")
                      ) : (
                        <div style={parchmentStyle("right")} className="h-full w-full" />
                      )
                    ) : (
                      renderIllustrationPage(currentSpread, plateProgress, "right")
                    )}

                    {flipShadowStrength > 0.01 && (
                      <div
                        aria-hidden="true"
                        style={{ opacity: flipShadowStrength }}
                        className="pointer-events-none absolute inset-0 bg-[#231407]"
                      />
                    )}
                  </div>
                )}

                {/* MOITIÉ DROITE STATIQUE */}
                {((!isRtl && openProgress > 0.04) || (isRtl && openProgress >= 1)) && (
                  <div
                    className="absolute bottom-3.5 right-3.5 top-3 w-[calc(50%-14px)] overflow-hidden rounded-r-md border-y border-r border-[#C5AF87]"
                    style={{ transform: "translateZ(0px)" }}
                  >
                    {isRtl ? (
                      renderIllustrationPage(currentSpread, plateProgress, "left")
                    ) : openProgress < 1 ? (
                      renderStoryPage(spreads[0], "left")
                    ) : !nextSpread ? (
                      renderStoryPage(currentSpread, "left")
                    ) : turnProgress > 0.005 ? (
                      renderStoryPage(nextSpread, "left")
                    ) : (
                      <div style={parchmentStyle("left")} className="h-full w-full" />
                    )}

                    {flipShadowStrength > 0.01 && (
                      <div
                        aria-hidden="true"
                        style={{ opacity: flipShadowStrength }}
                        className="pointer-events-none absolute inset-0 bg-[#231407]"
                      />
                    )}
                  </div>
                )}

                {/* FEUILLET 3D TOURNANT */}
                {openProgress >= 1 && nextSpread && (
                  <div
                    className="absolute bottom-3.5 top-3 z-30 w-[calc(50%-14px)]"
                    style={{
                      left: isRtl ? "14px" : "50%",
                      transformOrigin: isRtl ? "right center" : "left center",
                      transform: `translateZ(10px) rotateY(${leafAngle}deg)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Face avant (0° -> 90°) */}
                    <div
                      className={`absolute inset-0 overflow-hidden border border-[#C5AF87] shadow-[0_12px_32px_rgba(0,0,0,0.35)] ${
                        isRtl ? "rounded-l-md" : "rounded-r-md"
                      }`}
                      style={{
                        transform: "rotateY(0deg) translateZ(1px)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        opacity: turnProgress <= 0.5 ? 1 : 0,
                        pointerEvents: turnProgress <= 0.5 ? "auto" : "none",
                      }}
                    >
                      {renderStoryPage(
                        currentSpread,
                        isRtl ? "right" : "left"
                      )}
                      {turnProgress > 0.02 && (
                        <div
                          aria-hidden="true"
                          style={{ opacity: Math.min(0.32, turnProgress * 0.55) }}
                          className="pointer-events-none absolute inset-0 bg-[#231407]"
                        />
                      )}
                    </div>

                    {/* Face arrière (90° -> 180°) */}
                    <div
                      className={`absolute inset-0 overflow-hidden border border-[#C5AF87] shadow-[0_12px_32px_rgba(0,0,0,0.35)] ${
                        isRtl ? "rounded-r-md" : "rounded-l-md"
                      }`}
                      style={{
                        transform: "rotateY(180deg) translateZ(1px)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        opacity: turnProgress > 0.5 ? 1 : 0,
                        pointerEvents: turnProgress > 0.5 ? "auto" : "none",
                      }}
                    >
                      {renderIllustrationPage(
                        nextSpread,
                        0.3,
                        isRtl ? "left" : "right"
                      )}
                      {turnProgress < 0.98 && (
                        <div
                          aria-hidden="true"
                          style={{
                            opacity: Math.min(0.32, (1 - turnProgress) * 0.55),
                          }}
                          className="pointer-events-none absolute inset-0 bg-[#231407]"
                        />
                      )}
                    </div>
                  </div>
                )}

                {/* COUVERTURE AVANT CUIR 3D */}
                {openProgress < 1 && (
                  <div
                    className="absolute inset-y-0 z-40 w-1/2"
                    style={{
                      left: isRtl ? "0%" : "50%",
                      transformOrigin: isRtl ? "right center" : "left center",
                      transform: `translateZ(16px) rotateY(${coverAngle}deg)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        transform: "rotateY(0deg) translateZ(1px)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        opacity: easedOpen <= 0.5 ? 1 : 0,
                        pointerEvents: easedOpen <= 0.5 ? "auto" : "none",
                      }}
                    >
                      {renderLeatherFrontCover()}
                    </div>

                    <div
                      className={`absolute inset-0 rounded-xl border-2 border-[#B38836]/80 bg-[#0E1A2C] p-3 ${
                        isRtl ? "rounded-r-2xl" : "rounded-l-2xl"
                      }`}
                      style={{
                        transform: "rotateY(180deg) translateZ(1px)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        opacity: easedOpen > 0.5 ? 1 : 0,
                        pointerEvents: easedOpen > 0.5 ? "auto" : "none",
                      }}
                    >
                      <div className="h-full w-full overflow-hidden rounded-md border border-[#C5AF87]">
                        {renderIllustrationPage(
                          spreads[0],
                          0.2,
                          isRtl ? "left" : "right"
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ==================== MOBILE / TABLETTE : LIVRE PARCHEMIN ==================== */}
          <div
            className="relative z-10 w-full max-w-md lg:hidden"
            style={{ perspective: "1400px" }}
          >
            {!isBookOpen ? (
              <div
                className="h-[510px] w-full"
                style={{
                  transformOrigin: isRtl ? "right center" : "left center",
                  transform: `rotateY(${coverAngle * 0.45}deg)`,
                }}
              >
                {renderLeatherFrontCover()}
              </div>
            ) : (
              <div className="flex max-h-[75vh] flex-col overflow-hidden rounded-2xl border-2 border-[#B38836]/80 bg-[#0E1A2C] p-1.5 shadow-2xl">
                <div className="flex gap-1 overflow-x-auto pb-1.5">
                  {HISTORY_ACTS.map((act) => (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => jumpToAct(act.id)}
                      className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                        activeAct?.id === act.id
                          ? "bg-[#C49A45] text-[#0B192C]"
                          : "bg-[#152842] text-[#E8C87D]"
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

                <div className="overflow-y-auto rounded-lg">
                  {renderStoryPage(visualSpread, isRtl ? "right" : "left")}
                </div>
              </div>
            )}
          </div>

          {/* Barre de contrôle discrète sous le livre */}
          <div className="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-3">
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
                    isBookOpen && visualSpread.pageNumber === sp.pageNumber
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
