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

/**
 * Couleurs d'encre harmonieuses sur papier parchemin beige vieilli (1 palette par acte)
 */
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
    primary: "#173F5F", // Encre bleu de Prusse
    secondary: "#8C6223", // Encre ocre dorée
    badgeBg: "bg-[#173F5F]/10 border-[#173F5F]/35",
    badgeText: "text-[#173F5F]",
    deskGlow: "from-[#1A293F]/45",
  },
  constantine: {
    primary: "#0E5A54", // Encre émeraude zellige
    secondary: "#93542A", // Terre cuite constantinoise
    badgeBg: "bg-[#0E5A54]/10 border-[#0E5A54]/35",
    badgeText: "text-[#0E5A54]",
    deskGlow: "from-[#123836]/45",
  },
  "sadek-hamani": {
    primary: "#5C3A1B", // Encre sépia d'archive
    secondary: "#9A6B22", // Or ancien
    badgeBg: "bg-[#7A4D1F]/10 border-[#8C6223]/40",
    badgeText: "text-[#6E441A]",
    deskGlow: "from-[#3B2A16]/45",
  },
  lycee: {
    primary: "#132944", // Bleu nuit institutionnel
    secondary: "#0F6A62", // Émeraude lycée
    badgeBg: "bg-[#132944]/10 border-[#C49A45]/50",
    badgeText: "text-[#132944]",
    deskGlow: "from-[#163447]/45",
  },
};

/**
 * Dessins multi-traits propres : chaque élément du tableau est un trait indépendant.
 * Le stylo plume se lève physiquement entre chaque trait ! (ViewBox : 0 0 280 110)
 */
const QUILL_SKETCHES: Record<string, string[]> = {
  // Acte I — Compas d'Euclide & Spirale d'or
  "maths-1": [
    "M 84 22 C 84 14, 94 14, 94 22",
    "M 86 23 L 60 92",
    "M 92 23 L 116 92",
    "M 50 85 A 50 50 0 0 0 124 85",
    "M 148 22 L 244 22 L 244 82 L 148 82 Z",
    "M 208 22 L 208 82",
    "M 208 58 L 244 58",
    "M 148 82 A 60 60 0 0 1 208 22 A 36 36 0 0 1 244 58 A 24 24 0 0 1 220 82 A 14 14 0 0 1 208 68",
  ],
  // Acte I — Portrait d'Al-Khwarizmi (savant à turban) & parabole
  "maths-2": [
    "M 90 46 C 85 28, 102 14, 128 14 C 154 14, 168 28, 162 46 C 148 50, 106 50, 90 46",
    "M 95 34 C 115 24, 140 24, 159 36",
    "M 102 22 C 120 18, 140 20, 154 28",
    "M 156 47 C 158 53, 158 57, 163 63 C 162 66, 157 67, 154 68 C 156 72, 154 77, 148 79",
    "M 100 49 C 96 60, 101 74, 113 83 C 125 91, 142 89, 148 79",
    "M 76 100 C 88 90, 100 86, 114 86",
    "M 146 86 C 160 88, 174 92, 184 100",
    "M 202 88 Q 224 24, 246 88",
    "M 196 72 L 252 72",
  ],
  // Acte I — Cercle d'Euler & sinusoïde
  "maths-3": [
    "M 36 58 L 152 58",
    "M 94 18 L 94 98",
    "M 128 58 A 34 34 0 1 1 60 58 A 34 34 0 1 1 128 58",
    "M 94 58 L 118 34",
    "M 110 58 A 16 16 0 0 0 105 47",
    "M 164 58 C 178 22, 192 22, 206 58 C 220 94, 234 94, 248 58",
  ],
  // Acte I — Escalier de récurrence & cube géométrique
  "maths-4": [
    "M 34 90 L 60 90 L 60 72 L 86 72 L 86 54 L 112 54 L 112 36",
    "M 192 18 L 232 38 L 232 78 L 192 98 L 152 78 L 152 38 Z",
    "M 152 38 L 192 58 L 232 38",
    "M 192 58 L 192 98",
  ],
  // Acte II — Ibn al-Qunfudh (astronome à turban & astrolabe)
  "const-1": [
    "M 60 46 C 56 28, 72 16, 96 16 C 118 16, 132 28, 126 46 C 112 50, 74 50, 60 46",
    "M 65 33 C 84 24, 108 24, 124 35",
    "M 120 47 C 122 54, 126 59, 122 64 C 122 73, 114 82, 100 86 C 84 88, 70 78, 70 50",
    "M 50 100 C 64 90, 78 86, 98 86 C 114 86, 126 92, 136 100",
    "M 240 58 A 30 30 0 1 1 180 58 A 30 30 0 1 1 240 58",
    "M 210 20 A 5 5 0 1 1 209.9 20",
    "M 186 58 L 234 58",
    "M 210 34 L 210 82",
    "M 194 42 L 226 74",
  ],
  // Acte II — Arc polylobé du Palais d'Ahmed Bey & étoile Khatam
  "const-2": [
    "M 62 96 L 62 56",
    "M 70 96 L 70 56",
    "M 210 96 L 210 56",
    "M 218 96 L 218 56",
    "M 66 56 C 66 44, 78 40, 88 44 C 90 30, 106 24, 118 32 C 126 18, 154 18, 162 32 C 174 24, 190 30, 192 44 C 202 40, 214 44, 214 56",
    "M 122 54 L 158 54 L 158 90 L 122 90 Z",
    "M 140 47 L 165 72 L 140 97 L 115 72 Z",
  ],
  // Acte II — Pont suspendu de Constantine
  "const-3": [
    "M 72 96 L 72 24 L 84 24 L 84 96",
    "M 196 96 L 196 24 L 208 24 L 208 96",
    "M 26 72 L 254 72",
    "M 26 58 Q 52 46, 78 24 C 108 62, 126 68, 140 68 C 154 68, 172 62, 202 24 Q 228 46, 254 58",
    "M 102 52 L 102 72",
    "M 121 64 L 121 72",
    "M 159 64 L 159 72",
    "M 178 52 L 178 72",
    "M 26 96 L 58 76",
    "M 254 96 L 222 76",
  ],
  // Acte III — Portrait d'éducateur à chéchia
  "sadek-1": [
    "M 108 38 L 112 18 C 126 14, 150 14, 164 18 L 168 38 C 150 40, 126 40, 108 38",
    "M 110 22 C 102 28, 100 36, 98 44",
    "M 164 39 C 166 48, 170 55, 166 60 C 165 65, 162 73, 153 78 C 141 84, 122 82, 114 70 C 109 62, 108 50, 112 39",
    "M 156 50 A 5.5 5.5 0 1 1 145 50 A 5.5 5.5 0 1 1 156 50",
    "M 145 50 L 132 48",
    "M 84 100 C 98 88, 114 84, 138 84 C 162 84, 178 88, 192 100",
  ],
  // Acte III — Livre ouvert & flamme du savoir
  "sadek-2": [
    "M 140 88 C 118 80, 90 80, 68 86 L 68 48 C 90 42, 118 44, 140 54",
    "M 140 88 C 162 80, 190 80, 212 86 L 212 48 C 190 42, 162 44, 140 54",
    "M 140 54 L 140 88",
    "M 82 58 L 124 58",
    "M 82 68 L 124 68",
    "M 156 58 L 198 58",
    "M 156 68 L 198 68",
    "M 140 42 C 130 34, 132 22, 140 12 C 148 22, 150 34, 140 42",
  ],
  // Acte III — Arche de transmission
  "sadek-3": [
    "M 76 96 L 76 52 C 76 24, 106 16, 140 16 C 174 16, 204 24, 204 52 L 204 96",
    "M 94 96 L 94 56 C 94 36, 114 30, 140 30 C 166 30, 186 36, 186 56 L 186 96",
    "M 122 96 A 18 18 0 0 1 158 96",
    "M 140 70 L 140 50",
    "M 120 76 L 108 62",
    "M 160 76 L 172 62",
  ],
  // Acte IV — Emblème du Lycée (Étoile Khatam & Sigma)
  "lycee-1": [
    "M 110 26 L 170 26 L 170 86 L 110 86 Z",
    "M 140 14 L 182 56 L 140 98 L 98 56 Z",
    "M 162 56 A 22 22 0 1 1 118 56 A 22 22 0 1 1 162 56",
    "M 150 44 L 130 44 L 142 56 L 130 68 L 150 68",
  ],
  // Acte IV — Rayonnement des 22 wilayas
  "lycee-2": [
    "M 146 54 A 6 6 0 1 1 134 54 A 6 6 0 1 1 146 54",
    "M 52 32 Q 96 28, 134 52",
    "M 44 68 Q 90 66, 134 56",
    "M 228 30 Q 186 28, 146 52",
    "M 234 66 Q 190 66, 146 56",
    "M 92 94 Q 112 72, 136 60",
    "M 192 94 Q 170 72, 144 60",
  ],
  // Acte IV — Trophée inter-lycées
  "lycee-3": [
    "M 114 22 L 166 22 C 166 50, 154 64, 140 64 C 126 64, 114 50, 114 22",
    "M 114 30 C 98 30, 98 50, 116 52",
    "M 166 30 C 182 30, 182 50, 164 52",
    "M 140 64 L 140 84",
    "M 120 84 L 160 84 L 166 94 L 114 94 Z",
    "M 140 31 L 143 39 L 151 39 L 145 44 L 147 52 L 140 47 L 133 52 L 135 44 L 129 39 L 137 39 Z",
  ],
  // Chapitre V — Symbole infini ∞ & paraphe calligraphique
  finale: [
    "M 140 52 C 118 26, 78 26, 78 52 C 78 78, 118 78, 140 52 C 162 26, 202 26, 202 52 C 202 78, 162 78, 140 52",
    "M 66 88 Q 140 76, 214 88",
  ],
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
    marginaliaLabel: "هامش المخطوط",
    finaleTag: "الفصل الخامس · صفحة مفتوحة",
    finaleTitle: "التكملة تُكتب اليوم… بأقلام تلاميذنا.",
    finaleBody:
      "هذه الصفحة شبه بيضاء عن قصد: كل برهان يُنجَز في القسم، كل مشروع نادٍ علمي وكل تتويج قادم سيُضيف سطراً جديداً إلى كتاب الثانوية الجهوية للرياضيات الصادق حماني.",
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
    marginaliaLabel: "Note en marge",
    finaleTag: "Chapitre V · Page ouverte sur l’avenir",
    finaleTitle: "La suite s’écrit aujourd’hui… par nos élèves.",
    finaleBody:
      "Cette dernière page reste volontairement presque vierge : chaque démonstration réussie, chaque projet de club et chaque future promotion viendra y inscrire la suite de l’histoire du Lycée Sadek Hamani.",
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
    marginaliaLabel: "Margin note",
    finaleTag: "Chapter V · An Open Folio",
    finaleTitle: "The next chapter is being written today…",
    finaleBody:
      "This final folio is intentionally left open: every theorem proved in class, every student club project, and every graduating class adds new lines to the story of Sadek Hamani Regional High School.",
    finaleNote: "Constantine · 2024 – ∞",
    ctaHome: "Return Home",
    ctaPortal: "Member Portal →",
  },
} as const;

/**
 * Style papier parchemin vieilli réaliste (texture fibre + vignette douce + courbure vers la reliure)
 */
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
 * Stylo plume multi-traits : dessine chaque trait proprement et SE LÈVE physiquement entre deux traits !
 */
function QuillMultiStrokeSketch({
  sketchKey,
  progress,
  inkColor,
  showPen,
}: {
  sketchKey: string;
  progress: number;
  inkColor: string;
  showPen: boolean;
}) {
  const strokes = QUILL_SKETCHES[sketchKey] ?? QUILL_SKETCHES.finale;
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const clamped = Math.min(1, Math.max(0, progress));

  const [state, setState] = useState<{
    lengths: number[];
    dashOffsets: number[];
    penX: number;
    penY: number;
    groundX: number;
    groundY: number;
    lift: number;
    active: boolean;
  }>({
    lengths: strokes.map(() => 200),
    dashOffsets: strokes.map(() => 200),
    penX: 80,
    penY: 50,
    groundX: 80,
    groundY: 50,
    lift: 0,
    active: false,
  });

  useEffect(() => {
    const els = strokes.map((_, i) => pathRefs.current[i]);
    const lengths = els.map((el) => {
      if (!el) return 180;
      try {
        const l = el.getTotalLength();
        return l > 0 && !Number.isNaN(l) ? l : 180;
      } catch {
        return 180;
      }
    });

    const n = strokes.length;
    const gapWeight = 0.24; // Pause de levée de plume entre deux traits
    const totalTimeline = n + Math.max(0, n - 1) * gapWeight;
    const cursor = clamped * totalTimeline;

    const dashOffsets = [...lengths];
    let penX = 140;
    let penY = 55;
    let groundX = 140;
    let groundY = 55;
    let lift = 0;

    let acc = 0;
    let located = false;

    for (let i = 0; i < n; i++) {
      const drawStart = acc;
      const drawEnd = acc + 1;

      if (cursor >= drawEnd) {
        dashOffsets[i] = 0;
      } else if (cursor > drawStart) {
        const localP = cursor - drawStart;
        dashOffsets[i] = lengths[i] * (1 - localP);
        const el = els[i];
        if (el) {
          try {
            const pt = el.getPointAtLength(lengths[i] * localP);
            penX = pt.x;
            penY = pt.y;
            groundX = pt.x;
            groundY = pt.y;
            lift = 0;
            located = true;
          } catch {
            // ignore
          }
        }
      } else {
        dashOffsets[i] = lengths[i];
      }

      acc = drawEnd;

      // Phase de levée du stylo vers le trait suivant
      if (i < n - 1) {
        const gapStart = acc;
        const gapEnd = acc + gapWeight;
        if (!located && cursor >= gapStart && cursor < gapEnd) {
          const gapP = (cursor - gapStart) / gapWeight;
          const prevEl = els[i];
          const nextEl = els[i + 1];
          if (prevEl && nextEl) {
            try {
              const p1 = prevEl.getPointAtLength(lengths[i]);
              const p2 = nextEl.getPointAtLength(0);
              groundX = p1.x + (p2.x - p1.x) * gapP;
              groundY = p1.y + (p2.y - p1.y) * gapP;
              lift = Math.sin(gapP * Math.PI) * 14;
              penX = groundX + lift * 0.35;
              penY = groundY - lift;
              located = true;
            } catch {
              // ignore
            }
          }
        }
        acc = gapEnd;
      }
    }

    if (!located && clamped >= 0.99 && els[n - 1]) {
      try {
        const endPt = els[n - 1]!.getPointAtLength(lengths[n - 1]);
        penX = endPt.x;
        penY = endPt.y;
        groundX = endPt.x;
        groundY = endPt.y;
      } catch {
        // ignore
      }
    }

    setState({
      lengths,
      dashOffsets,
      penX,
      penY,
      groundX,
      groundY,
      lift,
      active: showPen && clamped > 0.01 && clamped < 0.985,
    });
  }, [sketchKey, strokes, clamped, showPen]);

  return (
    <div className="relative mt-2.5 rounded-xl border border-[#8C6223]/30 bg-[#EFE2C6]/65 px-2.5 py-1 shadow-inner">
      <svg
        viewBox="0 0 280 110"
        fill="none"
        className="h-[88px] w-full overflow-visible sm:h-[96px]"
      >
        {/* Esquisse au crayon très pâle */}
        {strokes.map((d, i) => (
          <path
            key={`ghost-${sketchKey}-${i}`}
            d={d}
            stroke={inkColor}
            strokeOpacity="0.1"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {/* Traits d'encre nets dessinés un par un */}
        {strokes.map((d, i) => (
          <path
            key={`ink-${sketchKey}-${i}`}
            ref={(el) => {
              pathRefs.current[i] = el;
            }}
            d={d}
            stroke={inkColor}
            strokeWidth="2.05"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={state.lengths[i] ?? 200}
            strokeDashoffset={state.dashOffsets[i] ?? 200}
          />
        ))}

        {/* Stylo plume physique avec ombre portée quand il se lève */}
        {state.active && (
          <g>
            {/* Ombre douce sur le papier quand le stylo se soulève */}
            {state.lift > 0.8 && (
              <ellipse
                cx={state.groundX}
                cy={state.groundY + 2}
                rx={3.5 + state.lift * 0.15}
                ry={1.5 + state.lift * 0.06}
                fill="#3A250F"
                fillOpacity={Math.max(0.08, 0.25 - state.lift * 0.01)}
              />
            )}

            <g transform={`translate(${state.penX}, ${state.penY})`}>
              {/* Point d'encre uniquement lorsque la plume touche le parchemin */}
              {state.lift < 1 && (
                <circle cx="0" cy="0" r="2.1" fill={inkColor} />
              )}

              <g transform="rotate(-14)">
                {/* Bec doré */}
                <path
                  d="M 0 0 L 10 -15 L 18 -10 L 0 0 Z"
                  fill="#E8C36A"
                  stroke="#6E4E16"
                  strokeWidth="0.85"
                />
                <line
                  x1="1"
                  y1="-1"
                  x2="9"
                  y2="-9"
                  stroke="#2B1C0E"
                  strokeWidth="0.7"
                />
                <circle cx="9.6" cy="-9.6" r="1.1" fill="#2B1C0E" />

                {/* Bague laiton */}
                <path
                  d="M 10 -15.5 L 18.5 -9.8 L 21 -13 L 12.5 -18.8 Z"
                  fill="#C49A45"
                  stroke="#FAF3E3"
                  strokeWidth="0.5"
                />

                {/* Corps laqué bleu nuit harmonisé au lycée */}
                <path
                  d="M 12.5 -18.8 L 21 -13 L 52 -53 C 54 -56, 51 -60, 47 -58 L 12.5 -18.8 Z"
                  fill="#0B192C"
                  stroke="#D9B45E"
                  strokeWidth="0.85"
                />
                <line
                  x1="17"
                  y1="-19"
                  x2="45"
                  y2="-53"
                  stroke="#5EEAD4"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                />
              </g>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * Planches gravées à l'encre ancienne sur papier parchemin (côté Illustration)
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
        {/* Cadre de gravure scientifique */}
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
  const openUnits = 0.85;
  const drawRatio = 0.62;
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
    scrollToUnit(openUnits + clamped + 0.54, true);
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
        scrollToUnit(openUnits + idx + 0.54, false);
      }, 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentSpread = spreads[spreadIndex] ?? spreads[0];
  const nextSpread =
    spreadIndex < totalSpreads - 1 ? spreads[spreadIndex + 1] : null;

  const drawProgress =
    openProgress < 1
      ? 0
      : spreadIndex === totalSpreads - 1
      ? Math.min(1, spreadUnit / 0.8)
      : Math.min(1, spreadUnit / drawRatio);

  const rawTurn =
    openProgress < 1 || !nextSpread
      ? 0
      : Math.min(1, Math.max(0, (spreadUnit - drawRatio) / (1 - drawRatio)));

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

  // Angles 3D dans un repère dir="ltr" invariant
  const coverAngle = isRtl ? easedOpen * 180 : -easedOpen * 180;
  const closedCenterShift = isRtl
    ? (1 - easedOpen) * 25
    : -(1 - easedOpen) * 25;
  const leafAngle = isRtl ? turnProgress * 180 : -turnProgress * 180;
  const flipShadowStrength = Math.sin(turnProgress * Math.PI) * 0.36;
  const isBookOpen = openProgress > 0.55;

  // Épaisseur réaliste des piles de feuilles (gauche / droite)
  const ratioRead = spreadIndex / Math.max(1, totalSpreads - 1);
  const leftStackPx = isRtl
    ? Math.round(14 - ratioRead * 9)
    : Math.round(5 + ratioRead * 9);
  const rightStackPx = isRtl
    ? Math.round(5 + ratioRead * 9)
    : Math.round(14 - ratioRead * 9);

  function getActInkProgress(spread: BookSpread, localDraw: number) {
    if (spread.kind !== "step") return localDraw;
    return (
      (spread.stepIndexInAct + Math.max(0.25, localDraw)) / spread.actStepsCount
    );
  }

  /* Page Illustration (Parchemin vieilli + Planche gravée) */
  function renderIllustrationPage(
    spread: BookSpread,
    localDraw: number,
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
            <FinaleAntiquePlate progress={localDraw} />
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

        <div className="my-2 min-h-[205px] flex-1">
          <AntiqueEngravingPlate
            actId={act.id}
            progress={getActInkProgress(spread, localDraw)}
            activeStepIndex={spread.stepIndexInAct}
          />
        </div>

        <div className="border-t border-[#8C6223]/30 pt-2.5">
          <p className="text-[11px] italic text-[#4A3724]">{caption}</p>
        </div>
      </div>
    );
  }

  /* Page d'Écriture (Parchemin vieilli + Texte + Stylo plume multi-traits + Marginalia) */
  function renderStoryPage(
    spread: BookSpread,
    localDraw: number,
    isActiveWritingPage: boolean,
    gutterSide: "left" | "right"
  ) {
    if (spread.kind === "finale") {
      return (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          style={parchmentStyle(gutterSide)}
          className="relative flex h-full w-full flex-col justify-between p-6 text-[#231A11] sm:p-7"
        >
          {/* Filet d'encadrement de manuscrit */}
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
              className={`mt-3 text-sm text-[#433324] ${
                isRtl ? "leading-[1.85]" : "leading-relaxed"
              }`}
            >
              {ui.finaleBody}
            </p>

            <QuillMultiStrokeSketch
              sketchKey="finale"
              progress={localDraw}
              inkColor="#0E5A54"
              showPen={isActiveWritingPage}
            />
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
        className="relative flex h-full w-full flex-col justify-between p-5 text-[#231A11] sm:p-7"
      >
        {/* Cadre intérieur fin de livre ancien */}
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
            className={`mt-2 text-xs text-[#3F3021] sm:text-[13.5px] ${
              isRtl ? "leading-[1.85]" : "leading-relaxed"
            }`}
          >
            {body}
          </p>

          {/* Stylo plume multi-traits sur parchemin */}
          <QuillMultiStrokeSketch
            sketchKey={spread.step.id}
            progress={localDraw}
            inkColor={ink.primary}
            showPen={isActiveWritingPage}
          />
        </div>

        {/* Annotation manuscrite en marge */}
        <div className="relative z-10 mt-2.5">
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

        {/* Nerfs / côtes de reliure cuir le long du dos */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 w-7 ${
            isRtl
              ? "right-0 border-l border-[#C49A45]/35 bg-gradient-to-l from-black/55 via-[#1C2F4A]/45 to-transparent"
              : "left-0 border-r border-[#C49A45]/35 bg-gradient-to-r from-black/55 via-[#1C2F4A]/45 to-transparent"
          }`}
        />

        {/* Double cadre doré gaufré */}
        <div className="pointer-events-none absolute inset-3.5 rounded-lg border border-[#C49A45]/60" />
        <div className="pointer-events-none absolute inset-5 rounded-md border border-[#C49A45]/30" />

        {/* Coins en laiton vieilli */}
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

  /* Motif tranche de feuilles empilées (pour le réalisme 3D du bloc papier) */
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
        style={{ height: `${Math.round((totalUnits + 0.6) * 90)}vh` }}
        className="relative"
      >
        {/* Table de lecture sombre avec halo chaud de lampe */}
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden bg-[#081220] px-4 py-4 sm:px-6">
          {/* Halo lumineux doux au-dessus du pupitre */}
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

          {/* ==================== VERSION DESKTOP : VRAI LIVRE ANCIEN EN 3D ==================== */}
          <div
            dir="ltr"
            className="relative z-10 hidden w-full max-w-5xl lg:block"
            style={{ perspective: "2400px" }}
          >
            {/* Ensemble livre légèrement incliné en 3D comme posé sur un pupitre */}
            <div
              className="relative mx-auto h-[550px] w-full max-w-[960px]"
              style={{
                transform: `translateX(${closedCenterShift}%) rotateX(5deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Ombre portée douce du livre sur le bureau */}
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

              {/* Signets en ruban / parchemin dépassant de la tranche */}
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

              {/* CHÂSSIS DU LIVRE 3D (Couverture cuir + Tranche papier + Pages) */}
              <div
                className="relative h-full w-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* PLAT ARRIÈRE CUIR + TRANCHE GAUCHE (visible dès que la moitié gauche existe) */}
                {(isRtl || openProgress > 0.5) && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-l-2xl border-y-2 border-l-2 border-[#B38836]/80 bg-[#0E1A2C] shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
                    style={{ transform: "translateZ(-4px)" }}
                  >
                    {/* Tranche verticale gauche de feuilles empilées */}
                    <div
                      style={{
                        ...verticalPaperEdgeStyle,
                        width: `${leftStackPx}px`,
                      }}
                      className="absolute bottom-3 left-2 top-3 rounded-l-sm border-y border-l border-[#9A7A4C]/70 shadow-inner"
                    />
                    {/* Tranche horizontale basse gauche */}
                    <div
                      style={horizontalPaperEdgeStyle}
                      className="absolute bottom-1 left-3 right-0 h-2.5 rounded-bl-sm border-b border-l border-[#9A7A4C]/65"
                    />
                  </div>
                )}

                {/* PLAT ARRIÈRE CUIR + TRANCHE DROITE (visible dès que la moitié droite existe) */}
                {(!isRtl || openProgress > 0.5) && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-1/2 rounded-r-2xl border-y-2 border-r-2 border-[#B38836]/80 bg-[#0E1A2C] shadow-[0_24px_50px_rgba(0,0,0,0.75)]"
                    style={{ transform: "translateZ(-4px)" }}
                  >
                    {/* Tranche verticale droite de feuilles empilées */}
                    <div
                      style={{
                        ...verticalPaperEdgeStyle,
                        width: `${rightStackPx}px`,
                      }}
                      className="absolute bottom-3 right-2 top-3 rounded-r-sm border-y border-r border-[#9A7A4C]/70 shadow-inner"
                    />
                    {/* Tranche horizontale basse droite */}
                    <div
                      style={horizontalPaperEdgeStyle}
                      className="absolute bottom-1 left-0 right-3 h-2.5 rounded-br-sm border-b border-r border-[#9A7A4C]/65"
                    />
                  </div>
                )}

                {/* DOS / RELIURE CENTRALE EN CUIR (colonne vertébrale du livre) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-5 -translate-x-1/2 bg-gradient-to-r from-[#091220] via-[#1C2F4A] to-[#091220] shadow-[inset_0_0_10px_rgba(0,0,0,0.85)]"
                  style={{ transform: "translateZ(-2px)" }}
                />

                {/* ========== MOITIÉ GAUCHE STATIQUE (0% -> 50%) ========== */}
                {((isRtl && openProgress > 0.04) || (!isRtl && openProgress >= 1)) && (
                  <div
                    className="absolute bottom-3.5 left-3.5 top-3 w-[calc(50%-14px)] overflow-hidden rounded-l-md border-y border-l border-[#C5AF87]"
                    style={{ transform: "translateZ(0px)" }}
                  >
                    {isRtl ? (
                      openProgress < 1 ? (
                        renderStoryPage(spreads[0], 0, false, "right")
                      ) : !nextSpread ? (
                        renderStoryPage(currentSpread, drawProgress, true, "right")
                      ) : turnProgress > 0.005 ? (
                        renderStoryPage(nextSpread, 0, false, "right")
                      ) : (
                        <div style={parchmentStyle("right")} className="h-full w-full" />
                      )
                    ) : (
                      renderIllustrationPage(currentSpread, drawProgress, "right")
                    )}

                    {/* Ombre dynamique lorsque la page tourne au-dessus */}
                    {flipShadowStrength > 0.01 && (
                      <div
                        aria-hidden="true"
                        style={{ opacity: flipShadowStrength }}
                        className="pointer-events-none absolute inset-0 bg-[#231407]"
                      />
                    )}
                  </div>
                )}

                {/* ========== MOITIÉ DROITE STATIQUE (50% -> 100%) ========== */}
                {((!isRtl && openProgress > 0.04) || (isRtl && openProgress >= 1)) && (
                  <div
                    className="absolute bottom-3.5 right-3.5 top-3 w-[calc(50%-14px)] overflow-hidden rounded-r-md border-y border-r border-[#C5AF87]"
                    style={{ transform: "translateZ(0px)" }}
                  >
                    {isRtl ? (
                      renderIllustrationPage(currentSpread, drawProgress, "left")
                    ) : openProgress < 1 ? (
                      renderStoryPage(spreads[0], 0, false, "left")
                    ) : !nextSpread ? (
                      renderStoryPage(currentSpread, drawProgress, true, "left")
                    ) : turnProgress > 0.005 ? (
                      renderStoryPage(nextSpread, 0, false, "left")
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

                {/* ========== FEUILLET 3D TOURNANT (surélevé Z=10px = ZÉRO chevauchement) ========== */}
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
                    {/* Face AVANT (0° -> 90°) : Page d'écriture courante */}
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
                        drawProgress,
                        turnProgress < 0.06,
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

                    {/* Face ARRIÈRE (90° -> 180°) : Planche gravée suivante */}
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
                        0.2,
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

                {/* ========== COUVERTURE AVANT CUIR 3D (Z=16px pendant l'ouverture) ========== */}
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
                    {/* Extérieur cuir gaufré */}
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

                    {/* Intérieur couverture -> 1re Planche parchemin */}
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
                          0.15,
                          isRtl ? "left" : "right"
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ==================== VERSION MOBILE / TABLETTE : LIVRE PARCHEMIN ==================== */}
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
                  {renderStoryPage(
                    visualSpread,
                    drawProgress,
                    true,
                    isRtl ? "right" : "left"
                  )}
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
