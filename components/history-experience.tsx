"use client";

import FloatingVisitorAi from "@/components/floating-visitor-ai";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AhmedBeyArchCrown,
  FloatingMathField,
  KhatamPatternOverlay,
  LyceeEmblem,
} from "@/components/constantine-motifs";
import {
  HISTORY_ACTS,
  type HistoryAct,
  type HistoryActId,
} from "@/lib/history-content";

type Locale = "fr" | "ar";

/**
 * Scène visuelle réactive au scroll (0 -> 1) et à l'étape active de chaque acte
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
        {/* Grille fine */}
        <g stroke="#38BDF8" strokeOpacity="0.14" strokeWidth="0.7">
          {[50, 110, 170, 230, 290].map((y) => (
            <line key={`mh-${y}`} x1="20" y1={y} x2="400" y2={y} />
          ))}
          {[70, 140, 210, 280, 350].map((x) => (
            <line key={`mv-${x}`} x1={x} y1="20" x2={x} y2="320" />
          ))}
        </g>

        {/* Rectangles d'or emboîtés qui apparaissent progressivement */}
        <g
          stroke="#F3D689"
          strokeOpacity={0.25 + p * 0.55}
          strokeWidth="1.1"
          style={{ transition: "stroke-opacity 300ms" }}
        >
          <rect x="65" y="65" width="290" height="180" />
          <line x1="245" y1="65" x2="245" y2="245" />
          <line x1="245" y1="176" x2="355" y2="176" />
          <line x1="288" y1="176" x2="288" y2="245" />
        </g>

        {/* Spirale de Fibonacci tracée en direct par le scroll */}
        <path
          d="M65 245 A180 180 0 0 1 245 65 A110 110 0 0 1 355 175 A68 68 0 0 1 287 243 A42 42 0 0 1 245 201 A26 26 0 0 1 271 175"
          stroke="#38BDF8"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="680"
          strokeDashoffset={spiralOffset}
        />

        {/* Cercle trigonométrique d'Euler tournant avec le scroll */}
        <g transform={`translate(210, 170) rotate(${orbitAngle})`}>
          <circle
            r="74"
            stroke="#F3D689"
            strokeOpacity={activeStepIndex >= 2 ? 0.75 : 0.22}
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
          <line
            x1="0"
            y1="0"
            x2="74"
            y2="0"
            stroke="#5EEAD4"
            strokeOpacity={activeStepIndex >= 2 ? 0.9 : 0.25}
            strokeWidth="1.4"
          />
          <circle cx="74" cy="0" r="4.5" fill="#F3D689" />
        </g>

        {/* Formules dynamiques selon l'étape */}
        <text
          x="36"
          y="46"
          fill="#38BDF8"
          fillOpacity={activeStepIndex === 0 ? 1 : 0.35}
          fontSize="12"
          fontFamily="monospace"
        >
          φ = (1 + √5) / 2
        </text>
        <text
          x="265"
          y="46"
          fill="#F3D689"
          fillOpacity={activeStepIndex === 1 ? 1 : 0.35}
          fontSize="12"
          fontFamily="monospace"
        >
          ax² + bx + c = 0
        </text>
        <text
          x="36"
          y="305"
          fill="#5EEAD4"
          fillOpacity={activeStepIndex === 2 ? 1 : 0.35}
          fontSize="13"
          fontFamily="monospace"
        >
          e^(iπ) + 1 = 0
        </text>
        <text
          x="232"
          y="305"
          fill="#FAF7F0"
          fillOpacity={activeStepIndex === 3 ? 1 : 0.35}
          fontSize="12"
          fontFamily="monospace"
        >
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
        {/* Astrolabe d'Ibn al-Qunfudh (tourne avec le scroll) */}
        <g transform={`translate(210, 118) rotate(${astrolabeRotate})`}>
          <circle
            r="72"
            stroke="#F3D689"
            strokeOpacity={activeStepIndex === 0 ? 0.85 : 0.28}
            strokeWidth="1.2"
          />
          <circle
            r="52"
            stroke="#2DD4BF"
            strokeOpacity={activeStepIndex === 0 ? 0.85 : 0.28}
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <rect
            x="-36"
            y="-36"
            width="72"
            height="72"
            stroke="#F3D689"
            strokeOpacity="0.35"
            strokeWidth="0.9"
          />
          <rect
            x="-36"
            y="-36"
            width="72"
            height="72"
            transform="rotate(45)"
            stroke="#2DD4BF"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          <circle cx="0" cy="-72" r="3.5" fill="#F3D689" />
          <circle cx="72" cy="0" r="3" fill="#2DD4BF" />
        </g>

        {/* Galerie d'arches du Palais d'Ahmed Bey */}
        <g
          stroke="#F3D689"
          strokeOpacity={activeStepIndex >= 1 ? 0.75 : 0.2}
          strokeWidth="1.25"
          style={{ transition: "stroke-opacity 400ms" }}
        >
          {[80, 210, 340].map((cx) => (
            <path
              key={cx}
              d={`M${cx - 56} 296 V246 C${cx - 56} 233 ${cx - 44} 228 ${cx - 34} 231 C${cx - 34} 218 ${cx - 20} 213 ${cx - 11} 220 C${cx - 7} 211 ${cx - 3} 209 ${cx} 215 C${cx + 3} 209 ${cx + 7} 211 ${cx + 11} 220 C${cx + 20} 213 ${cx + 34} 218 ${cx + 34} 231 C${cx + 44} 228 ${cx + 56} 233 ${cx + 56} 246 V296`}
            />
          ))}
        </g>

        {/* Pont suspendu + courbe de la chaînette tracée au scroll */}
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
                strokeOpacity={p > idx * 0.12 ? 0.65 : 0.1}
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
    const haloRadius = 48 + p * 46;

    return (
      <svg viewBox="0 0 420 340" fill="none" className="h-full w-full">
        {/* Halo lumineux qui s'élargit au fil de la biographie */}
        <circle
          cx="210"
          cy="160"
          r={haloRadius}
          fill="#F3D689"
          fillOpacity={0.08 + p * 0.12}
        />
        <circle
          cx="210"
          cy="160"
          r={haloRadius + 24}
          stroke="#F3D689"
          strokeOpacity="0.22"
          strokeDasharray="4 6"
        />

        {/* Grande arche d'archive façon Palais */}
        <path
          d="M72 292 V136 C72 114 92 104 110 110 C112 84 140 72 162 84 C174 62 196 56 210 68 C224 56 246 62 258 84 C280 72 308 84 310 110 C328 104 348 114 348 136 V292"
          stroke="#F3D689"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <line x1="56" y1="292" x2="364" y2="292" stroke="#D97757" strokeOpacity="0.55" strokeWidth="1.2" />

        {/* Ruban d'encre dorée calligraphique qui se trace au scroll */}
        <path
          d="M44 268 C110 250 120 198 168 188 C202 180 218 206 252 196 C300 182 318 122 378 96"
          stroke="#F3D689"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="720"
          strokeDashoffset={inkOffset}
        />

        {/* Livre ouvert stylisé — El Tarbiya wa El Taâlim */}
        <g transform="translate(210, 174)">
          <path
            d="M0 24 C-18 14 -48 14 -66 22 V-24 C-48 -32 -18 -32 0 -20 C18 -32 48 -32 66 -24 V22 C48 14 18 14 0 24 Z"
            fill="#1D160C"
            fillOpacity="0.75"
            stroke="#F3D689"
            strokeWidth="1.5"
          />
          <line x1="0" y1="-20" x2="0" y2="24" stroke="#D97757" strokeWidth="1.2" />
          {/* Lignes lumineuses sur les pages */}
          {[-8, 0, 8].map((ly, idx) => (
            <g key={ly} stroke="#F3D689" strokeOpacity={activeStepIndex >= idx ? 0.85 : 0.2} strokeWidth="1.1">
              <line x1="-52" y1={ly} x2="-14" y2={ly} />
              <line x1="14" y1={ly} x2="52" y2={ly} />
            </g>
          ))}
        </g>

        {/* Monogramme & légende */}
        <text
          x="210"
          y="256"
          textAnchor="middle"
          fill="#F3D689"
          fontSize="14"
          fontFamily="Georgia, serif"
          fontStyle="italic"
        >
          El Tarbiya wa El Taâlim
        </text>
        <text
          x="210"
          y="276"
          textAnchor="middle"
          fill="#FAF7F0"
          fillOpacity="0.65"
          fontSize="10.5"
          fontFamily="monospace"
        >
          SADEK HAMANI · CONSTANTINE
        </text>
      </svg>
    );
  }

  // Acte IV : Histoire du Lycée (fond lumineux Ivoire / Or / Émeraude)
  const rayProgress = 420 * (1 - p);
  const strokeMain = isLight ? "#0B192C" : "#FAF7F0";

  return (
    <svg viewBox="0 0 420 340" fill="none" className="h-full w-full">
      {/* Rayons convergeant de tout l'Est algérien vers Constantine */}
      {[
        { x: 52, y: 74, label: "Béjaïa" },
        { x: 112, y: 46, label: "Jijel" },
        { x: 318, y: 52, label: "Annaba" },
        { x: 372, y: 114, label: "Tébessa" },
        { x: 342, y: 244, label: "El Oued" },
        { x: 96, y: 248, label: "Biskra" },
        { x: 54, y: 162, label: "Sétif" },
      ].map((pt) => (
        <g key={pt.label}>
          <path
            d={`M${pt.x} ${pt.y} Q${(pt.x + 210) / 2} ${(pt.y + 154) / 2 - 14} 210 154`}
            stroke="#0F766E"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="420"
            strokeDashoffset={rayProgress}
          />
          <circle cx={pt.x} cy={pt.y} r="3.5" fill="#C49A45" />
          <text
            x={pt.x}
            y={pt.y - 8}
            textAnchor="middle"
            fill={strokeMain}
            fillOpacity="0.6"
            fontSize="9.5"
            fontFamily="monospace"
          >
            {pt.label}
          </text>
        </g>
      ))}

      {/* Étoile octogonale centrale du lycée qui s'illumine */}
      <g transform={`translate(210, 154) rotate(${p * 45})`}>
        <rect x="-34" y="-34" width="68" height="68" fill="#0F766E" fillOpacity="0.12" stroke="#0F766E" strokeWidth="1.4" />
        <rect
          x="-34"
          y="-34"
          width="68"
          height="68"
          transform="rotate(45)"
          fill="#C49A45"
          fillOpacity="0.14"
          stroke="#C49A45"
          strokeWidth="1.4"
        />
      </g>
      <circle cx="210" cy="154" r="20" fill="#0B192C" stroke="#C49A45" strokeWidth="1.8" />
      <path
        d="M218 144H203L212 154L203 164H218"
        stroke="#FAF7F0"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Frise chronologique vivante en bas */}
      <line x1="48" y1="292" x2="372" y2="292" stroke="#0B192C" strokeOpacity="0.2" strokeWidth="2" />
      <line
        x1="48"
        y1="292"
        x2={48 + 324 * p}
        y2="292"
        stroke="#0F766E"
        strokeWidth="2.6"
      />
      {[
        { x: 48, yr: "Oct. 2024" },
        { x: 210, yr: "112 élèves" },
        { x: 372, yr: "★ N°1 Wilaya" },
      ].map((m, idx) => (
        <g key={m.yr}>
          <circle
            cx={m.x}
            cy="292"
            r={activeStepIndex >= idx ? 5.5 : 4}
            fill={activeStepIndex >= idx ? "#C49A45" : "#FAF7F0"}
            stroke="#0B192C"
            strokeWidth="1.5"
          />
          <text
            x={m.x}
            y="314"
            textAnchor="middle"
            fill="#0B192C"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            {m.yr}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Un acte complet de Scrollytelling avec théâtre visuel sticky + étapes narratives
 */
function ScrollyActSection({
  act,
  nextAct,
  locale,
}: {
  act: HistoryAct;
  nextAct?: HistoryAct;
  locale: Locale;
}) {
  const isRtl = locale === "ar";
  const isLight = Boolean(act.isLightFinale);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const [actProgress, setActProgress] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    let frameId = 0;

    const updateScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight * 0.6);
      const raw = (-rect.top + window.innerHeight * 0.25) / totalScrollable;
      setActProgress(Math.min(1, Math.max(0, raw)));

      // Détecte l'étape la plus centrée dans l'écran
      const viewportCenter = window.innerHeight * 0.48;
      let closestIdx = 0;
      let minDist = Infinity;
      stepRefs.current.forEach((node, idx) => {
        if (!node) return;
        const r = node.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const dist = Math.abs(center - viewportCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setActiveStepIndex(closestIdx);
    };

    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const currentStep = act.steps[activeStepIndex] ?? act.steps[0];

  const headingFontStyle = {
    fontFamily: isRtl
      ? "var(--font-serif-ar), Georgia, serif"
      : "var(--font-serif-fr), Georgia, serif",
  };

  return (
    <section
      id={act.id}
      ref={sectionRef}
      className={`relative scroll-mt-20 overflow-x-clip border-b bg-gradient-to-b py-20 sm:py-28 ${
        act.bgGradient
      } ${
        isLight
          ? "border-[#C49A45]/30 text-[#0B192C]"
          : "border-[#C49A45]/25 text-[#FAF7F0]"
      }`}
    >
      <KhatamPatternOverlay
        color={isLight ? "#C49A45" : act.secondaryAccent}
        accentColor={act.accent}
        opacity={isLight ? 0.08 : 0.06}
        patternId={`khatam-act-${act.id}`}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* En-tête de l'acte */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span
              style={{
                borderColor: `${act.accent}66`,
                color: act.accent,
              }}
              className="rounded-full border px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
            >
              {isRtl ? act.tagAr : act.tagFr}
            </span>
            <span className="font-mono text-xs opacity-60">
              {Math.round(actProgress * 100)}%
            </span>
          </div>

          <h2
            style={headingFontStyle}
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl"
          >
            <span style={{ color: act.accent }} className="mr-3">
              {act.roman}.
            </span>
            {isRtl ? act.titleAr : act.titleFr}
          </h2>

          <p
            className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
              isLight ? "text-[#3A475A]" : "text-[#FAF7F0]/75"
            }`}
          >
            {isRtl ? act.leadAr : act.leadFr}
          </p>
        </div>

        {/* Cœur Scrollytelling : Théâtre Sticky + Cartes Narratives */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12">
          {/* Colonne Sticky : Théâtre animé sous arche du Palais */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div
              className={`overflow-hidden rounded-3xl border shadow-2xl ${
                isLight
                  ? "border-[#C49A45]/45 bg-white/95"
                  : "border-[#C49A45]/35 bg-[#07111F]/85 backdrop-blur-md"
              }`}
            >
              <div className={isLight ? "bg-[#0B192C] px-4 pt-3" : "px-4 pt-3"}>
                <AhmedBeyArchCrown
                  stroke="#F3D689"
                  accent={act.accent}
                  className="h-12 w-full"
                />
              </div>

              <div className="px-4 pb-2 pt-2">
                <div className="h-[260px] w-full sm:h-[310px]">
                  <ActMotionStage
                    actId={act.id}
                    progress={actProgress}
                    activeStepIndex={activeStepIndex}
                    isLight={isLight}
                  />
                </div>
              </div>

              {/* Bandeau légende synchronisé avec l'étape en cours */}
              <div
                className={`border-t px-5 py-4 ${
                  isLight
                    ? "border-[#0B192C]/10 bg-[#FAF7F0]"
                    : "border-[#C49A45]/25 bg-[#081526]/90"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ color: act.accent }}
                    className="font-mono text-xs font-semibold"
                  >
                    {currentStep.formulaOrQuote}
                  </span>
                  <span className="font-mono text-[10px] opacity-60">
                    0{activeStepIndex + 1} / 0{act.steps.length}
                  </span>
                </div>
                <p
                  className={`mt-1 text-xs ${
                    isLight ? "text-[#475569]" : "text-[#FAF7F0]/70"
                  }`}
                >
                  {isRtl ? currentStep.captionAr : currentStep.captionFr}
                </p>

                {/* Jauge d'avancement de l'acte */}
                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#C49A45]/20">
                  <div
                    style={{
                      width: `${Math.round(actProgress * 100)}%`,
                      backgroundColor: act.accent,
                    }}
                    className="h-full transition-[width] duration-150"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Colonne défilante : Les jalons narratifs */}
          <div className="space-y-8 lg:col-span-6 lg:py-8">
            {act.steps.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <article
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className={`rounded-3xl border p-7 transition-all duration-500 sm:p-8 ${
                    isLight
                      ? isActive
                        ? "border-[#0F766E] bg-white shadow-[0_22px_50px_-18px_rgba(11,25,44,0.22)]"
                        : "border-[#C49A45]/25 bg-white/70 opacity-75"
                      : isActive
                      ? "border-[#F3D689]/70 bg-[#0D1E34]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]"
                      : "border-[#C49A45]/20 bg-[#0A1728]/55 opacity-65"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ color: act.accent }}
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                    >
                      {isRtl ? step.eraAr : step.eraFr}
                    </span>
                    <span className="font-mono text-xs opacity-45">0{idx + 1}</span>
                  </div>

                  <h3
                    style={headingFontStyle}
                    className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl"
                  >
                    {isRtl ? step.titleAr : step.titleFr}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed sm:text-base ${
                      isLight ? "text-[#3A475A]" : "text-[#FAF7F0]/80"
                    }`}
                  >
                    {isRtl ? step.bodyAr : step.bodyFr}
                  </p>

                  <div
                    className={`mt-5 inline-flex items-center rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold ${
                      isLight
                        ? "border-[#0F766E]/30 bg-[#FAF7F0] text-[#0F766E]"
                        : "border-[#C49A45]/35 bg-[#07111F]/70 text-[#F3D689]"
                    }`}
                  >
                    {step.formulaOrQuote}
                  </div>
                </article>
              );
            })}

            {/* Carte de transition cinématographique vers l'acte suivant */}
            {nextAct && (
              <a
                href={`#${nextAct.id}`}
                className="group flex items-center justify-between rounded-2xl border border-[#C49A45]/45 bg-[#0B192C]/80 px-6 py-5 text-[#FAF7F0] transition-all hover:border-[#F3D689] hover:bg-[#102642]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5EEAD4]">
                    {isRtl ? "الفصل الموالي" : "Acte suivant"}
                  </p>
                  <p style={headingFontStyle} className="mt-1 text-xl font-semibold text-[#F3D689]">
                    {nextAct.roman}. {isRtl ? nextAct.titleAr : nextAct.titleFr}
                  </p>
                </div>
                <span className="text-xl text-[#F3D689] transition-transform group-hover:translate-y-1">
                  ↓
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HistoryExperience() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [globalProgress, setGlobalProgress] = useState(0);
  const [activeActId, setActiveActId] = useState<HistoryActId>("mathematiques");

  const isRtl = locale === "ar";

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setGlobalProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }

      // Détermine l'acte visible
      for (const act of HISTORY_ACTS) {
        const el = document.getElementById(act.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.25) {
          setActiveActId(act.id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headingFontStyle = {
    fontFamily: isRtl
      ? "var(--font-serif-ar), Georgia, serif"
      : "var(--font-serif-fr), Georgia, serif",
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={{
        fontFamily: isRtl
          ? "var(--font-sans-ar), system-ui, sans-serif"
          : "var(--font-sans-fr), system-ui, sans-serif",
      }}
      className="min-h-screen bg-[#071324] text-[#FAF7F0]"
    >
      {/* Barre de progression globale */}
      <div className="fixed left-0 top-0 z-[70] h-[3px] w-full bg-transparent">
        <div
          style={{ width: `${globalProgress}%` }}
          className="h-full bg-gradient-to-r from-[#38BDF8] via-[#2DD4BF] via-60% to-[#F3D689] transition-[width] duration-150"
        />
      </div>

      {/* Navigation sticky avec sélecteur des 4 Actes */}
      <header className="sticky top-0 z-50 border-b border-[#C49A45]/25 bg-[#081424]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <Link href="/" className="flex items-center gap-2.5 text-xs font-semibold text-[#E8C87D] hover:text-white">
            <LyceeEmblem className="h-8 w-8 shrink-0" />
            <span>{isRtl ? "← العودة إلى الرئيسية" : "← Accueil du Lycée"}</span>
          </Link>

          {/* Pilules des 4 Actes */}
          <nav className="flex flex-wrap items-center gap-1.5">
            {HISTORY_ACTS.map((act) => {
              const active = activeActId === act.id;
              return (
                <a
                  key={act.id}
                  href={`#${act.id}`}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#C49A45] text-[#0B192C] shadow-sm"
                      : "text-[#FAF7F0]/70 hover:bg-[#132944] hover:text-[#FAF7F0]"
                  }`}
                >
                  {act.roman}.{" "}
                  <span className="hidden sm:inline">
                    {isRtl ? act.titleAr : act.titleFr.split(" ")[0]}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocale(locale === "fr" ? "ar" : "fr")}
              className="rounded-lg border border-[#14B8A6]/45 bg-[#0F766E]/20 px-3 py-1.5 text-xs font-medium text-[#5EEAD4]"
            >
              {locale === "fr" ? "العربية" : "FR"}
            </button>
            <Link
              href="/login"
              className="rounded-lg bg-[#C49A45] px-3 py-1.5 text-xs font-semibold text-[#0B192C] hover:bg-[#E0B862]"
            >
              {isRtl ? "فضاء الأعضاء" : "Espace Membre"}
            </Link>
          </div>
        </div>
      </header>

      {/* Ouverture cinématographique */}
      <section className="relative overflow-hidden border-b border-[#C49A45]/25 bg-gradient-to-b from-[#06101E] via-[#0B1D36] to-[#071324] px-6 py-24 text-center sm:py-32">
        <KhatamPatternOverlay color="#C49A45" accentColor="#38BDF8" opacity={0.07} patternId="khatam-hist-hero" />
        <FloatingMathField tone="dark" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5EEAD4]">
            {isRtl ? "رحلة تفاعلية عبر التمرير · 4 فصول" : "Expérience Scrollytelling · 4 Actes"}
          </p>
          <h1
            style={headingFontStyle}
            className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-[#FAF7F0] sm:text-6xl"
          >
            {isRtl
              ? "من الكونية الرياضية إلى صرح الصادق حماني"
              : "De l’universel mathématique au Lycée Sadek Hamani."}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#FAF7F0]/75 sm:text-base">
            {isRtl
              ? "مرّر الصفحة ببطء لترى الرسومات الهندسية، جسور قسنطينة ومسيرة الصادق حماني تتشكل أمام عينيك."
              : "Faites défiler lentement la page : au fil de votre lecture, les tracés géométriques, les ponts de Constantine, la mémoire de Sadek Hamani et la naissance du lycée prennent vie."}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href="#mathematiques"
              className="btn-prestige-shimmer rounded-xl bg-gradient-to-r from-[#C49A45] to-[#E2BC6B] px-6 py-3 text-sm font-semibold text-[#0B192C] shadow-lg"
            >
              {isRtl ? "ابدأ الرحلة من الفصل الأول ↓" : "Commencer l’Acte I ↓"}
            </a>
          </div>
        </div>
      </section>

      {/* Les 4 Actes enchaînés */}
      <main>
        {HISTORY_ACTS.map((act, idx) => (
          <ScrollyActSection
            key={act.id}
            act={act}
            nextAct={HISTORY_ACTS[idx + 1]}
            locale={locale}
          />
        ))}
      </main>

      {/* Final : Passerelle vers la vitrine et le portail membre */}
      <footer className="border-t border-[#C49A45]/35 bg-[#0B192C] px-6 py-16 text-center text-[#FAF7F0]">
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5EEAD4]">
            {isRtl ? "القصة مستمرة" : "La suite s’écrit aujourd’hui"}
          </p>
          <h2 style={headingFontStyle} className="mt-3 text-3xl font-semibold text-[#F3D689]">
            {isRtl
              ? "اكتشف بوابة الثانوية الجهوية للرياضيات"
              : "Rejoignez la vie quotidienne du lycée"}
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/"
              className="rounded-xl border border-[#C49A45]/45 px-5 py-2.5 text-xs font-semibold text-[#FAF7F0] hover:border-[#F3D689]"
            >
              {isRtl ? "العودة إلى الواجهة الرئيسية" : "Retourner à l’accueil"}
            </Link>
            <Link
              href="/login"
              className="btn-prestige-shimmer rounded-xl bg-[#C49A45] px-5 py-2.5 text-xs font-semibold text-[#0B192C] hover:bg-[#E0B862]"
            >
              {isRtl ? "دخول فضاء الأعضاء →" : "Accéder à l’Espace Membre →"}
            </Link>
          </div>
        </div>
      </footer>
      <FloatingVisitorAi locale={locale} />
    </div>
  );
}
