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

/**
 * Dessins à TRAIT CONTINU (1 seul tracé sans lever la plume) pour chaque page d'écriture.
 * ViewBox : 0 0 280 112
 */
const CONTINUOUS_QUILL_PATHS: Record<string, string> = {
  // Acte I — Compas & spirale d'or
  "maths-1":
    "M 24 92 L 82 92 L 120 22 C 123 15, 129 15, 132 22 L 164 92 C 186 92, 212 84, 218 60 C 223 39, 206 22, 186 25 C 169 28, 160 42, 164 57 C 168 69, 180 75, 192 71 C 200 68, 204 60, 201 53 C 198 47, 191 45, 186 49 C 182 52, 183 58, 189 59 C 208 63, 228 92, 256 92",
  // Acte I — Silhouette de savant coiffé d'un turban (Al-Khwarizmi)
  "maths-2":
    "M 24 96 C 56 96, 80 94, 96 86 C 104 81, 110 72, 110 63 C 102 56, 98 42, 104 30 C 110 18, 126 13, 142 14 C 158 15, 172 22, 174 34 C 176 42, 166 46, 152 44 C 136 42, 120 36, 112 28 C 120 21, 138 19, 156 24 C 168 28, 172 36, 166 45 C 162 49, 160 52, 163 56 L 167 63 C 167 65, 164 66, 161 66 C 162 69, 161 72, 158 73 C 160 78, 155 86, 146 89 C 138 91, 130 88, 126 82 C 132 90, 148 95, 174 96 C 202 97, 232 94, 256 96",
  // Acte I — Courbe sinusoïdale, cercle trigonométrique & boucle d'Euler
  "maths-3":
    "M 22 60 C 42 20, 66 20, 86 60 C 106 100, 130 100, 146 60 C 162 20, 196 20, 204 56 C 211 87, 174 100, 154 78 C 134 56, 154 22, 182 24 C 210 26, 220 60, 202 76 C 184 92, 222 36, 242 56 C 252 66, 242 80, 230 74 C 220 69, 236 54, 258 58",
  // Acte I — Escalier de récurrence & cube géométrique
  "maths-4":
    "M 24 94 L 60 94 L 60 74 L 90 74 L 90 54 L 120 54 L 120 34 L 160 20 L 200 34 L 200 74 L 160 88 L 120 74 L 120 34 L 160 48 L 200 34 L 160 48 L 160 88 L 200 74 L 220 94 L 256 94",
  // Acte II — Silhouette d'Ibn al-Qunfudh (turban & astrolabe / croissant)
  "const-1":
    "M 22 96 C 50 96, 72 92, 86 84 C 93 79, 96 70, 95 62 C 88 55, 86 42, 92 31 C 98 20, 112 16, 126 18 C 140 20, 150 27, 150 37 C 150 44, 140 46, 126 43 C 112 40, 100 35, 97 28 C 106 22, 124 22, 140 28 C 149 32, 150 40, 144 47 L 149 59 C 149 62, 146 63, 143 64 C 144 72, 138 82, 128 85 C 120 87, 112 84, 110 78 C 122 92, 152 94, 182 74 C 202 60, 212 40, 202 26 C 192 14, 176 24, 180 40 C 184 55, 204 58, 216 46 C 226 36, 222 22, 232 32 L 238 24 L 240 34 L 250 36 L 240 40 L 238 50 L 232 42 C 224 56, 234 94, 258 96",
  // Acte II — Arche polylobée du Palais d'Ahmed Bey & étoile Khatam
  "const-2":
    "M 22 96 L 60 96 L 60 64 C 60 54, 70 50, 78 53 C 78 42, 90 37, 100 42 C 104 31, 116 28, 124 35 C 130 23, 146 23, 152 35 C 160 28, 172 31, 176 42 C 186 37, 198 42, 198 53 C 206 50, 216 54, 216 64 L 216 96 L 138 96 L 120 78 L 138 60 L 156 78 L 138 96 L 125 91 L 125 65 L 151 65 L 151 91 L 258 96",
  // Acte II — Pont suspendu de Constantine au-dessus du Rhumel
  "const-3":
    "M 18 82 Q 50 64, 76 26 L 76 96 L 86 96 L 86 26 C 112 68, 126 76, 138 76 C 150 76, 164 68, 190 26 L 190 96 L 200 96 L 200 26 Q 226 64, 260 82 L 18 82 C 56 82, 90 96, 138 96 C 186 96, 220 82, 260 82",
  // Acte III — Silhouette constantinoise d'éducateur (chéchia & profil)
  "sadek-1":
    "M 24 96 C 56 96, 82 92, 98 84 C 106 79, 110 71, 110 63 C 104 55, 104 42, 110 32 L 112 20 C 124 14, 150 14, 162 20 L 164 32 C 150 34, 124 34, 110 32 C 122 30, 150 30, 164 32 C 167 40, 166 48, 162 53 L 167 61 C 166 64, 163 65, 160 66 C 160 72, 156 82, 146 86 C 136 89, 126 86, 122 79 C 132 90, 154 96, 184 96 C 210 96, 236 93, 258 96",
  // Acte III — Livre ouvert & flamme du savoir (El Tarbiya wa El Taâlim)
  "sadek-2":
    "M 24 92 C 60 92, 80 88, 90 80 L 90 48 C 108 42, 126 44, 138 54 C 150 44, 168 42, 186 48 L 186 80 C 168 74, 150 76, 138 86 C 126 76, 108 74, 90 80 C 106 86, 124 88, 138 86 L 138 54 C 138 38, 128 30, 138 16 C 148 30, 138 38, 138 54 C 154 58, 170 88, 196 92 L 256 92",
  // Acte III — Arche de transmission vers les générations futures
  "sadek-3":
    "M 22 94 L 86 94 L 86 54 C 86 26, 110 18, 138 18 C 166 18, 190 26, 190 54 L 190 94 L 104 94 L 126 58 L 138 42 L 150 58 L 172 94 L 258 94",
  // Acte IV — Étoile octogonale & Sigma du Lycée
  "lycee-1":
    "M 22 92 L 94 92 L 94 28 L 182 28 L 182 92 L 110 92 L 138 18 L 190 60 L 138 100 L 86 60 L 138 18 C 138 32, 122 42, 122 42 L 154 42 L 128 42 L 146 60 L 128 78 L 154 78 C 178 78, 212 92, 258 92",
  // Acte IV — Flux des 22 wilayas convergeant vers Constantine
  "lycee-2":
    "M 22 88 C 64 88, 96 76, 138 56 C 108 34, 80 24, 50 28 C 90 34, 116 44, 138 56 C 160 44, 190 30, 228 26 C 196 42, 166 50, 138 56 C 172 68, 204 86, 258 88",
  // Acte IV — Trophée de la 1re place inter-lycées
  "lycee-3":
    "M 24 94 L 112 94 L 120 82 L 134 82 L 134 64 C 114 62, 106 46, 108 26 L 168 26 C 170 46, 162 62, 142 64 L 142 82 L 156 82 L 164 94 L 256 94",
  // Chapitre V — Paraphe calligraphique vers l'infini ∞
  finale:
    "M 22 72 C 54 72, 72 44, 102 44 C 126 44, 132 74, 156 74 C 178 74, 190 42, 212 42 C 230 42, 238 54, 238 62 C 238 72, 228 82, 212 82 C 190 82, 178 42, 156 42 C 134 42, 128 82, 156 82 C 180 82, 216 60, 256 52",
};

const UI_COPY = {
  ar: {
    backHome: "الرئيسية",
    memberPortal: "فضاء الأعضاء",
    coverEyebrow: "كتاب الذاكرة والعلم · قسنطينة",
    coverTitle: "من الكونية الرياضية إلى صرح الصادق حماني",
    coverSubtitle: "مخطوط تفاعلي في أربعة فصول",
    coverPrompt: "مرّر للأسفل لفتح الكتاب ومشاهدة القلم يرسم الفصول ↓",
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
    coverPrompt: "Faites défiler pour ouvrir le livre et voir la plume dessiner ↓",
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
    coverPrompt: "Scroll down to open the book and watch the quill draw ↓",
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
 * Stylo plume animé qui trace réellement une figure à trait continu au rythme du scroll
 */
function QuillContinuousSketch({
  pathKey,
  progress,
  inkColor,
  isLightPaper,
  showPen = true,
}: {
  pathKey: string;
  progress: number;
  inkColor: string;
  isLightPaper: boolean;
  showPen?: boolean;
}) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const pathD = CONTINUOUS_QUILL_PATHS[pathKey] ?? CONTINUOUS_QUILL_PATHS.finale;
  const clamped = Math.min(1, Math.max(0, progress));

  const [metrics, setMetrics] = useState({
    length: 720,
    tipX: 24,
    tipY: 94,
    tilt: 0,
  });

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    try {
      const total = el.getTotalLength();
      if (!total || Number.isNaN(total)) return;
      const dist = total * clamped;
      const pt = el.getPointAtLength(dist);
      const prevPt = el.getPointAtLength(Math.max(0, dist - 2.5));
      const dx = pt.x - prevPt.x;
      const dy = pt.y - prevPt.y;
      const rawDeg =
        dx === 0 && dy === 0 ? 0 : (Math.atan2(dy, dx) * 180) / Math.PI;
      const subtleTilt = Math.max(-14, Math.min(14, rawDeg * 0.16));

      setMetrics({
        length: total,
        tipX: pt.x,
        tipY: pt.y,
        tilt: subtleTilt,
      });
    } catch {
      // Ignore si masqué temporairement
    }
  }, [pathD, clamped]);

  const dashOffset = metrics.length * (1 - clamped);
  const penVisible = showPen && clamped > 0.01 && clamped < 0.995;

  return (
    <div
      className={`relative mt-3 rounded-xl border px-3 py-1.5 ${
        isLightPaper
          ? "border-[#C49A45]/35 bg-[#FAF5E8]/85"
          : "border-[#C49A45]/25 bg-[#07111F]/55"
      }`}
    >
      <svg
        viewBox="0 0 280 112"
        fill="none"
        className="h-[88px] w-full overflow-visible sm:h-[96px]"
      >
        {/* Esquisse fantôme ultra-légère pour guider le regard */}
        <path
          d={pathD}
          stroke={inkColor}
          strokeOpacity={isLightPaper ? 0.1 : 0.12}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Trait d'encre continu tracé par le stylo plume */}
        <path
          ref={pathRef}
          d={pathD}
          stroke={inkColor}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={metrics.length}
          strokeDashoffset={dashOffset}
        />

        {/* Stylo plume physique accroché exactement à la pointe du trait */}
        {penVisible && (
          <g
            transform={`translate(${metrics.tipX}, ${metrics.tipY}) rotate(${metrics.tilt})`}
          >
            {/* Goutte d'encre lumineuse au point de contact */}
            <circle cx="0" cy="0" r="2.6" fill={inkColor} />
            <circle cx="0" cy="0" r="5.5" fill={inkColor} fillOpacity="0.22" />

            {/* Plume dorée (bec + fente + œillet) orientée naturellement */}
            <g transform="rotate(-12)">
              {/* Pointe / bec doré */}
              <path
                d="M 0 0 L 11 -16 L 19 -11 L 0 0 Z"
                fill="#F3D689"
                stroke="#8A641E"
                strokeWidth="0.9"
              />
              {/* Fente centrale & trou de la plume */}
              <line x1="0.8" y1="-0.8" x2="9.5" y2="-9.5" stroke="#0B192C" strokeWidth="0.7" />
              <circle cx="10.2" cy="-10.2" r="1.2" fill="#0B192C" />

              {/* Bague en or */}
              <path
                d="M 10.5 -16.5 L 19.5 -10.5 L 22 -14 L 13 -20 Z"
                fill="#C49A45"
                stroke="#FAF7F0"
                strokeWidth="0.5"
              />

              {/* Corps laqué bleu nuit du stylo plume */}
              <path
                d="M 13 -20 L 22 -14 L 54 -56 C 56 -59, 53 -64, 49 -62 L 13 -20 Z"
                fill="#0B192C"
                stroke="#E8C87D"
                strokeWidth="0.9"
              />
              {/* Reflet fin sur le corps du stylo */}
              <line
                x1="18"
                y1="-20"
                x2="47"
                y2="-56"
                stroke="#5EEAD4"
                strokeOpacity="0.55"
                strokeWidth="1"
              />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * Planche gravée principale (côté Illustration)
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

function FinaleQuillPlate({ progress }: { progress: number }) {
  const strokeOff = 360 * (1 - Math.min(1, progress + 0.3));
  return (
    <svg viewBox="0 0 420 340" fill="none" className="h-full w-full">
      {[75, 110, 145, 180, 215, 250].map((y) => (
        <line key={y} x1="42" y1={y} x2="378" y2={y} stroke="#C49A45" strokeOpacity="0.22" strokeWidth="1" />
      ))}
      <path
        d="M58 215 C115 170 155 210 205 168 C242 136 276 168 320 120"
        stroke="#0F766E"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="360"
        strokeDashoffset={strokeOff}
      />
      <g transform="translate(322, 118) rotate(-32)">
        <path d="M0 0 C12 -28 38 -42 58 -48 C48 -24 30 -6 0 0 Z" fill="#C49A45" fillOpacity="0.28" stroke="#C49A45" strokeWidth="1.5" />
        <line x1="0" y1="0" x2="48" y2="-40" stroke="#0B192C" strokeWidth="1.2" />
      </g>
      <text x="210" y="298" textAnchor="middle" fill="#9A742B" fontSize="14" fontFamily="monospace">
        2024 ⟶ ∞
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
  const drawRatio = 0.62; // 0..0.62 = le stylo dessine ; 0.62..1 = la page se tourne réellement en 3D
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
    // Place juste à la fin du dessin du stylo pour voir la figure complète sans entamer le flip suivant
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

  // Progression du dessin au stylo plume (0 -> 1 pendant la lecture de la page)
  const drawProgress =
    openProgress < 1
      ? 0
      : spreadIndex === totalSpreads - 1
      ? Math.min(1, spreadUnit / 0.8)
      : Math.min(1, spreadUnit / drawRatio);

  // Progression du vrai tournage 3D de la page (0 -> 1) avec léger lissage (easeInOut)
  const rawTurn =
    openProgress < 1 || !nextSpread
      ? 0
      : Math.min(1, Math.max(0, (spreadUnit - drawRatio) / (1 - drawRatio)));
  const turnProgress =
    rawTurn < 0.5
      ? 2 * rawTurn * rawTurn
      : 1 - Math.pow(-2 * rawTurn + 2, 2) / 2;

  // Acte mis en avant dans la barre (bascule à mi-parcours du tournage)
  const visualSpread = turnProgress > 0.5 && nextSpread ? nextSpread : currentSpread;
  const activeAct: HistoryAct | null =
    visualSpread.kind === "step" ? visualSpread.act : null;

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

  // Angles 3D physiques dans un repère dir="ltr" invariant (aucun bug RTL) :
  // - FR/EN : couverture posée sur la moitié droite (left:50%), charnière gauche -> tourne 0° à -180°
  // - AR    : couverture posée sur la moitié gauche (left:0%), charnière droite -> tourne 0° à +180°
  const easedOpen =
    openProgress < 0.5
      ? 2 * openProgress * openProgress
      : 1 - Math.pow(-2 * openProgress + 2, 2) / 2;

  const coverAngle = isRtl ? easedOpen * 180 : -easedOpen * 180;
  const closedCenterShift = isRtl
    ? (1 - easedOpen) * 25
    : -(1 - easedOpen) * 25;
  const leafAngle = isRtl ? turnProgress * 180 : -turnProgress * 180;
  const flipShadowStrength = Math.sin(turnProgress * Math.PI) * 0.45;
  const isBookOpen = openProgress > 0.55;

  function getActInkProgress(spread: BookSpread, localDraw: number) {
    if (spread.kind !== "step") return localDraw;
    return (
      (spread.stepIndexInAct + Math.max(0.2, localDraw)) / spread.actStepsCount
    );
  }

  /* Rendu d'une page Illustration (planche gravée) */
  function renderIllustrationPage(spread: BookSpread, localDraw: number) {
    if (spread.kind === "finale") {
      return (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="flex h-full flex-col justify-between bg-[#F6EFE0] p-5 text-[#0B192C] sm:p-7"
        >
          <div className="overflow-hidden rounded-2xl bg-[#0B192C] px-3 pt-2.5">
            <AhmedBeyArchCrown stroke="#F3D689" accent="#14B8A6" className="h-10 w-full" />
          </div>
          <div className="my-2 flex-1">
            <FinaleQuillPlate progress={localDraw} />
          </div>
          <div className="flex items-center justify-between border-t border-[#C49A45]/30 pt-3 font-mono text-[11px] text-[#9A742B]">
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
    const isLightPlate = act.id === "lycee";
    const caption =
      locale === "ar"
        ? spread.step.captionAr
        : locale === "en"
        ? spread.step.captionEn
        : spread.step.captionFr;

    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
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

        <div className="my-2 min-h-[200px] flex-1">
          <ActMotionStage
            actId={act.id}
            progress={getActInkProgress(spread, localDraw)}
            activeStepIndex={spread.stepIndexInAct}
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
              {spread.step.formulaOrQuote}
            </span>
            <span className="shrink-0 font-mono text-[10px] opacity-65">
              {act.roman} · 0{spread.stepIndexInAct + 1}/0{spread.actStepsCount}
            </span>
          </div>
          <p className="mt-1 text-[11px] opacity-75">{caption}</p>
        </div>
      </div>
    );
  }

  /* Rendu d'une page d'écriture (Texte + Stylo Plume au trait continu + Marginalia) */
  function renderStoryPage(
    spread: BookSpread,
    localDraw: number,
    isActiveWritingPage: boolean
  ) {
    if (spread.kind === "finale") {
      return (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="relative flex h-full flex-col justify-between bg-[#FFFDF8] p-6 text-[#0B192C] sm:p-8"
        >
          <div>
            <span className="inline-block rounded-full border border-[#0F766E]/35 bg-[#0F766E]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              {ui.finaleTag}
            </span>

            <h2
              style={headingFontStyle}
              className={`mt-3 text-2xl font-semibold text-[#0B192C] sm:text-3xl ${
                isRtl ? "leading-[1.5]" : "leading-snug"
              }`}
            >
              {ui.finaleTitle}
              <span className="ml-1.5 inline-block h-6 w-0.5 animate-pulse bg-[#C49A45] align-middle" />
            </h2>

            <p
              className={`mt-3 text-sm text-[#3A475A] ${
                isRtl ? "leading-[1.85]" : "leading-relaxed"
              }`}
            >
              {ui.finaleBody}
            </p>

            <QuillContinuousSketch
              pathKey="finale"
              progress={localDraw}
              inkColor="#0F766E"
              isLightPaper
              showPen={isActiveWritingPage}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-3 border-t border-[#C49A45]/25 pt-4">
            <Link
              href="/"
              className="rounded-xl border border-[#0B192C]/20 bg-[#FAF7F0] px-4 py-2 text-xs font-semibold text-[#0B192C] transition-colors hover:border-[#C49A45]"
            >
              {ui.ctaHome}
            </Link>
            <Link
              href="/login"
              className="btn-prestige-shimmer rounded-xl bg-gradient-to-r from-[#0B192C] to-[#0F766E] px-4 py-2 text-xs font-semibold text-[#FAF7F0] shadow-md"
            >
              {ui.ctaPortal}
            </Link>
          </div>
        </div>
      );
    }

    const act = spread.act;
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

    const quillInkColor = act.isLightPaper
      ? act.id === "sadek-hamani"
        ? "#8A5E1A"
        : "#0F766E"
      : act.secondaryAccent;

    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className={`relative flex h-full flex-col justify-between p-5 sm:p-8 ${act.pageBg}`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              style={{
                color: act.accent,
                borderColor: `${act.accent}55`,
              }}
              className="rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
            >
              {tag}
            </span>
            <span className="font-mono text-[11px] opacity-55">
              {ui.pageLabel} {String(spread.pageNumber).padStart(2, "0")} /{" "}
              {String(totalSpreads).padStart(2, "0")}
            </span>
          </div>

          <p
            style={{ color: act.isLightPaper ? "#9A742B" : act.secondaryAccent }}
            className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
          >
            {era}
          </p>

          <h2
            style={headingFontStyle}
            className={`mt-1.5 text-xl font-semibold sm:text-2xl ${
              isRtl ? "leading-[1.45]" : "leading-snug"
            }`}
          >
            {title}
          </h2>

          <p
            className={`mt-2.5 text-xs sm:text-sm ${
              act.isLightPaper ? "text-[#3A475A]" : "text-[#FAF7F0]/84"
            } ${isRtl ? "leading-[1.85]" : "leading-relaxed"}`}
          >
            {body}
          </p>

          {/* Stylo plume dessinant la figure/silhouette au trait continu pendant le scroll */}
          <QuillContinuousSketch
            pathKey={spread.step.id}
            progress={localDraw}
            inkColor={quillInkColor}
            isLightPaper={act.isLightPaper}
            showPen={isActiveWritingPage}
          />
        </div>

        {/* Annotation manuscrite en marge (Marginalia) */}
        <div className="mt-3">
          <div
            className={`rounded-xl border border-dashed px-3.5 py-2.5 ${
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
              className={`mt-0.5 text-xs italic sm:text-sm ${
                isRtl ? "leading-relaxed" : "-rotate-[0.5deg]"
              }`}
            >
              {marginalia}
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* Couverture reliée extérieure */
  function renderFrontCoverFace() {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#C49A45]/75 bg-gradient-to-br from-[#081526] via-[#0D213B] to-[#0A2D33] p-6 text-center text-[#FAF7F0] shadow-[inset_0_0_40px_rgba(0,0,0,0.65)] sm:p-8"
      >
        <KhatamPatternOverlay
          color="#C49A45"
          accentColor="#14B8A6"
          opacity={0.11}
          animated={false}
          patternId="khatam-book-cover"
        />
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
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={bodyFontStyle}
      className="min-h-screen bg-[#071324] text-[#FAF7F0]"
    >
      {/* Barre de progression globale */}
      <div className="fixed left-0 top-0 z-[90] h-[3px] w-full bg-transparent">
        <div
          style={{ width: `${globalProgress}%` }}
          className="h-full bg-gradient-to-r from-[#38BDF8] via-[#2DD4BF] to-[#F3D689] transition-[width] duration-150"
        />
      </div>

      {/* En-tête opaque toujours lisible */}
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

          {/* ==================== VERSION DESKTOP : LIVRE 3D À VRAIES PAGES TOURNANTES ==================== */}
          <div
            dir="ltr"
            className="relative z-10 hidden w-full max-w-5xl lg:block"
            style={{ perspective: "2300px" }}
          >
            <div
              className="relative mx-auto h-[555px] w-full max-w-[960px]"
              style={{
                transform: `translateX(${closedCenterShift}%)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Signets dorés latéraux */}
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
                        isRtl ? "flex-row-reverse rounded-l-xl text-right" : "rounded-r-xl text-left"
                      } ${
                        isActCurrent
                          ? "scale-105 bg-[#C49A45] text-[#0B192C]"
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

              {/* Châssis du livre (LeftHalf = 0..50%, RightHalf = 50..100%) */}
              <div
                className="relative h-full w-full rounded-2xl border border-[#C49A45]/55 bg-[#091525] p-2 shadow-[0_35px_90px_-15px_rgba(0,0,0,0.88)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Tranches de papier sur les deux bords */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 left-0.5 z-10 w-1.5 rounded-l-lg bg-gradient-to-r from-[#C49A45]/45 via-[#FAF7F0]/35 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 right-0.5 z-10 w-1.5 rounded-r-lg bg-gradient-to-l from-[#C49A45]/45 via-[#FAF7F0]/35 to-transparent"
                />

                {/* MOITIÉ GAUCHE STATIQUE (0% -> 50%) */}
                <div
                  className={`absolute inset-y-2 left-2 w-[calc(50%-8px)] overflow-hidden rounded-l-xl border-r border-[#C49A45]/25 ${
                    !isRtl && openProgress < 1 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {isRtl
                    ? // En arabe, la page de gauche est la page d'écriture (révélée sous le feuillet qui tourne)
                      renderStoryPage(
                        openProgress < 1
                          ? spreads[0]
                          : nextSpread ?? currentSpread,
                        openProgress < 1 ? 0 : nextSpread ? 0.05 : drawProgress,
                        openProgress >= 1 && !nextSpread
                      )
                    : // En FR/EN, la page de gauche est la planche gravée courante
                      renderIllustrationPage(currentSpread, drawProgress)}

                  {/* Ombre de pliure centrale */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/35 to-transparent"
                  />
                  {/* Ombre portée quand une page passe au-dessus */}
                  {flipShadowStrength > 0.01 && (
                    <div
                      aria-hidden="true"
                      style={{ opacity: flipShadowStrength }}
                      className="pointer-events-none absolute inset-0 bg-black"
                    />
                  )}
                </div>

                {/* MOITIÉ DROITE STATIQUE (50% -> 100%) */}
                <div
                  className={`absolute inset-y-2 right-2 w-[calc(50%-8px)] overflow-hidden rounded-r-xl border-l border-[#C49A45]/25 ${
                    isRtl && openProgress < 1 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {isRtl
                    ? // En arabe, la page de droite est la planche gravée courante
                      renderIllustrationPage(currentSpread, drawProgress)
                    : // En FR/EN, la page de droite est la page d'écriture suivante (sous le feuillet qui tourne)
                      renderStoryPage(
                        openProgress < 1
                          ? spreads[0]
                          : nextSpread ?? currentSpread,
                        openProgress < 1 ? 0 : nextSpread ? 0.05 : drawProgress,
                        openProgress >= 1 && !nextSpread
                      )}

                  {/* Ombre de pliure centrale */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/35 to-transparent"
                  />
                  {flipShadowStrength > 0.01 && (
                    <div
                      aria-hidden="true"
                      style={{ opacity: flipShadowStrength }}
                      className="pointer-events-none absolute inset-0 bg-black"
                    />
                  )}
                </div>

                {/* FEUILLET 3D TOURNANT (actif dès que le livre est ouvert et qu'il existe une page suivante) */}
                {openProgress >= 1 && nextSpread && (
                  <div
                    className="absolute inset-y-2 z-30 w-[calc(50%-8px)]"
                    style={{
                      left: isRtl ? "8px" : "50%",
                      transformOrigin: isRtl ? "right center" : "left center",
                      transform: `rotateY(${leafAngle}deg)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Face avant : Page d'écriture courante (le stylo y dessine puis la page se soulève) */}
                    <div
                      className={`absolute inset-0 overflow-hidden shadow-2xl ${
                        isRtl ? "rounded-l-xl" : "rounded-r-xl"
                      }`}
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    >
                      {renderStoryPage(
                        currentSpread,
                        drawProgress,
                        turnProgress < 0.08
                      )}
                      {/* Ombre douce sur le pli */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-0 w-12 ${
                          isRtl
                            ? "right-0 bg-gradient-to-l from-black/30 to-transparent"
                            : "left-0 bg-gradient-to-r from-black/30 to-transparent"
                        }`}
                      />
                      {/* Assombrissement naturel quand la page monte vers 90° */}
                      {turnProgress > 0 && (
                        <div
                          aria-hidden="true"
                          style={{ opacity: Math.min(0.35, turnProgress * 0.55) }}
                          className="pointer-events-none absolute inset-0 bg-black"
                        />
                      )}
                    </div>

                    {/* Face arrière : Planche gravée suivante (se pose délicatement sur la moitié opposée) */}
                    <div
                      className={`absolute inset-0 overflow-hidden shadow-2xl ${
                        isRtl ? "rounded-r-xl" : "rounded-l-xl"
                      }`}
                      style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    >
                      {renderIllustrationPage(nextSpread, 0.15)}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-0 w-12 ${
                          isRtl
                            ? "left-0 bg-gradient-to-r from-black/30 to-transparent"
                            : "right-0 bg-gradient-to-l from-black/30 to-transparent"
                        }`}
                      />
                      {turnProgress < 1 && (
                        <div
                          aria-hidden="true"
                          style={{ opacity: Math.min(0.35, (1 - turnProgress) * 0.55) }}
                          className="pointer-events-none absolute inset-0 bg-black"
                        />
                      )}
                    </div>
                  </div>
                )}

                {/* COUVERTURE AVANT 3D (visible uniquement pendant l'ouverture 0 -> 1) */}
                {openProgress < 1 && (
                  <div
                    className="absolute inset-y-2 z-40 w-[calc(50%-8px)]"
                    style={{
                      left: isRtl ? "8px" : "50%",
                      transformOrigin: isRtl ? "right center" : "left center",
                      transform: `rotateY(${coverAngle}deg)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Face extérieure de la reliure */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    >
                      {renderFrontCoverFace()}
                    </div>

                    {/* Face intérieure de la couverture = 1re planche gravée qui se pose sans aucun flash */}
                    <div
                      className={`absolute inset-0 overflow-hidden ${
                        isRtl ? "rounded-r-xl" : "rounded-l-xl"
                      }`}
                      style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    >
                      {renderIllustrationPage(spreads[0], 0.1)}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-0 w-12 ${
                          isRtl
                            ? "left-0 bg-gradient-to-r from-black/35 to-transparent"
                            : "right-0 bg-gradient-to-l from-black/35 to-transparent"
                        }`}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ==================== VERSION MOBILE / TABLETTE : FOLIO 3D + STYLO PLUME ==================== */}
          <div
            className="relative z-10 w-full max-w-md lg:hidden"
            style={{ perspective: "1400px" }}
          >
            {!isBookOpen ? (
              <div
                className="h-[520px] w-full"
                style={{
                  transformOrigin: isRtl ? "right center" : "left center",
                  transform: `rotateY(${coverAngle * 0.45}deg)`,
                }}
              >
                {renderFrontCoverFace()}
              </div>
            ) : (
              <div
                className="flex max-h-[75vh] flex-col overflow-hidden rounded-2xl border border-[#C49A45]/50 bg-[#091525] shadow-2xl transition-transform duration-150"
                style={{
                  transformOrigin: isRtl ? "right center" : "left center",
                  transform:
                    turnProgress > 0.05
                      ? `rotateY(${
                          isRtl
                            ? Math.sin(turnProgress * Math.PI) * 14
                            : -Math.sin(turnProgress * Math.PI) * 14
                        }deg)`
                      : "none",
                }}
              >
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

                <div className="overflow-y-auto">
                  {renderStoryPage(visualSpread, drawProgress, true)}
                </div>
              </div>
            )}
          </div>

          {/* Barre de contrôle sous l'ouvrage */}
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
