"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Compteur qui défile fluidement jusqu'à sa valeur dès qu'il entre à l'écran
 */
export function AnimatedCounter({
  end,
  start = 0,
  prefix = "",
  suffix = "",
  duration = 1500,
}: {
  end: number;
  start?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(start);
  const ref = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(start + (end - start) * eased));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [start, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

/**
 * Conteneur d'apparition fluide au défilement
 */
export function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Emblème architectural : étoile octogonale Khatam émeraude & or + Sigma
 */
export function LyceeEmblem({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="8"
        y="8"
        width="28"
        height="28"
        fill="#0F766E"
        fillOpacity="0.22"
        stroke="#C49A45"
        strokeWidth="1.25"
        rx="2"
      />
      <rect
        x="8"
        y="8"
        width="28"
        height="28"
        transform="rotate(45 22 22)"
        fill="#1D4E89"
        fillOpacity="0.22"
        stroke="#E8C87D"
        strokeWidth="1.15"
        rx="2"
      />
      <circle
        cx="22"
        cy="22"
        r="11"
        fill="#0B192C"
        stroke="#C49A45"
        strokeWidth="1"
      />
      <path
        d="M27 16H17.5L23.5 22L17.5 28H27"
        stroke="#FAF7F0"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Motif géométrique Khatam qui défile subtilement en arrière-plan
 */
export function KhatamPatternOverlay({
  color = "#C49A45",
  accentColor = "#14B8A6",
  opacity = 0.09,
  animated = true,
  patternId = "khatam-constantine",
}: {
  color?: string;
  accentColor?: string;
  opacity?: number;
  animated?: boolean;
  patternId?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        className={`h-[calc(100%+144px)] w-[calc(100%+144px)] ${
          animated ? "animate-drift-khatam" : ""
        }`}
        style={{ opacity }}
      >
        <defs>
          <pattern
            id={patternId}
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke={color} strokeWidth="0.85">
              <rect x="20" y="20" width="32" height="32" />
              <rect
                x="20"
                y="20"
                width="32"
                height="32"
                transform="rotate(45 36 36)"
              />
              <circle
                cx="36"
                cy="36"
                r="6.5"
                stroke={accentColor}
                strokeWidth="0.9"
              />
              <path d="M0 36H13M59 36H72M36 0V13M36 59V72" strokeOpacity="0.55" />
              <circle cx="0" cy="0" r="4" stroke={accentColor} strokeOpacity="0.55" />
              <circle cx="72" cy="0" r="4" stroke={accentColor} strokeOpacity="0.55" />
              <circle cx="0" cy="72" r="4" stroke={accentColor} strokeOpacity="0.55" />
              <circle cx="72" cy="72" r="4" stroke={accentColor} strokeOpacity="0.55" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Champ de symboles mathématiques en lévitation douce
 */
export function FloatingMathField({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const symbols = [
    { text: "∫", top: "9%", left: "6%", size: "text-3xl", cls: "animate-float-a", delay: "0s" },
    { text: "∑", top: "22%", left: "88%", size: "text-4xl", cls: "animate-float-b", delay: "1.2s" },
    { text: "e^{iπ}+1=0", top: "14%", left: "44%", size: "text-xs font-mono", cls: "animate-float-a", delay: "2.4s" },
    { text: "∞", top: "68%", left: "9%", size: "text-3xl", cls: "animate-float-b", delay: "0.8s" },
    { text: "∇", top: "78%", left: "84%", size: "text-2xl", cls: "animate-float-a", delay: "1.8s" },
    { text: "φ", top: "48%", left: "93%", size: "text-3xl italic", cls: "animate-float-b", delay: "3.1s" },
    { text: "∀n∈ℕ", top: "82%", left: "46%", size: "text-xs font-mono", cls: "animate-float-a", delay: "2.0s" },
    { text: "∂f/∂x", top: "36%", left: "4%", size: "text-xs font-mono", cls: "animate-float-b", delay: "2.7s" },
    { text: "π", top: "60%", left: "51%", size: "text-2xl italic", cls: "animate-float-a", delay: "1.4s" },
  ];

  const colorClass = tone === "dark" ? "text-[#E8C87D]" : "text-[#0F766E]";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {symbols.map((s, idx) => (
        <span
          key={idx}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          className={`absolute font-serif ${s.size} ${s.cls} ${colorClass}`}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}

/**
 * Couronnement en arc polylobé inspiré du Palais d'Ahmed Bey avec écoinçons zellige colorés
 */
export function AhmedBeyArchCrown({
  stroke = "#E8C87D",
  accent = "#14B8A6",
  className = "w-full h-16",
}: {
  stroke?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 72"
      fill="none"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Cadre Alfiz */}
      <path
        d="M8 70V10H312V70"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity="0.4"
      />
      {/* Écoinçons colorés discrets */}
      <path
        d="M12 14H86L56 36L18 52V14Z"
        fill={accent}
        fillOpacity="0.16"
      />
      <path
        d="M308 14H234L264 36L302 52V14Z"
        fill={accent}
        fillOpacity="0.16"
      />
      {/* Arc polylobé principal */}
      <path
        d="M18 70 C18 55 28 50 38 52 C36 39 49 32 61 37 C63 23 79 17 92 24 C98 12 116 9 128 17 C137 7 151 5 160 13 C169 5 183 7 192 17 C204 9 222 12 228 24 C241 17 257 23 259 37 C271 32 284 39 282 52 C292 50 302 55 302 70"
        stroke={stroke}
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Double filet intérieur coloré */}
      <path
        d="M28 70 C30 59 38 55 46 57 C46 45 58 39 69 43 C72 32 86 27 97 33 C104 22 120 20 131 27 C140 18 152 16 160 23 C168 16 180 18 189 27 C200 20 216 22 223 33 C234 27 248 32 251 43 C262 39 274 45 274 57 C282 55 290 59 292 70"
        stroke={accent}
        strokeWidth="0.95"
        strokeOpacity="0.75"
      />
      {/* Rosaces géométriques dans les écoinçons */}
      {[32, 288].map((rx) => (
        <g key={rx}>
          <rect
            x={rx - 5}
            y="19"
            width="10"
            height="10"
            stroke={stroke}
            strokeWidth="0.8"
          />
          <rect
            x={rx - 5}
            y="19"
            width="10"
            height="10"
            transform={`rotate(45 ${rx} 24)`}
            stroke={accent}
            strokeWidth="0.8"
          />
          <circle cx={rx} cy="24" r="1.8" fill={stroke} />
        </g>
      ))}
    </svg>
  );
}

/**
 * Frise continue d'arches polylobées avec cabochons zellige émeraude & terre cuite
 */
export function BeyArcadeDivider() {
  return (
    <div className="mx-auto w-full overflow-hidden pt-2" aria-hidden="true">
      <svg
        viewBox="0 0 1200 48"
        fill="none"
        className="h-10 w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <line
          x1="0"
          y1="46"
          x2="1200"
          y2="46"
          stroke="#C49A45"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        {Array.from({ length: 10 }).map((_, i) => {
          const x = i * 120;
          const gemColor = i % 2 === 0 ? "#14B8A6" : "#D97757";
          return (
            <g key={i} transform={`translate(${x}, 0)`}>
              <path
                d="M6 46 C6 33 16 28 25 30 C25 18 37 13 46 18 C51 9 56 7 60 13 C64 7 69 9 74 18 C83 13 95 18 95 30 C104 28 114 33 114 46"
                stroke="#E8C87D"
                strokeOpacity="0.65"
                strokeWidth="1.25"
              />
              <circle cx="60" cy="29" r="3" fill={gemColor} fillOpacity="0.8" />
              <circle cx="60" cy="29" r="6" stroke={gemColor} strokeOpacity="0.32" strokeWidth="0.8" />
              <line
                x1="120"
                y1="14"
                x2="120"
                y2="46"
                stroke="#C49A45"
                strokeOpacity="0.28"
                strokeWidth="0.9"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Rosace zellige tournante discrète pour habiller les sections claires
 */
export function ZelligeRosette({ className = "h-28 w-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`animate-slow-spin ${className}`}
      aria-hidden="true"
    >
      <g transform="translate(60,60)">
        <rect x="-32" y="-32" width="64" height="64" stroke="#C49A45" strokeWidth="1" />
        <rect
          x="-32"
          y="-32"
          width="64"
          height="64"
          transform="rotate(45)"
          stroke="#0F766E"
          strokeWidth="1"
        />
        <rect
          x="-22"
          y="-22"
          width="44"
          height="44"
          transform="rotate(22.5)"
          stroke="#B85D3B"
          strokeWidth="0.8"
          strokeOpacity="0.7"
        />
        <circle r="46" stroke="#C49A45" strokeWidth="0.7" strokeDasharray="3 4" />
        <circle r="10" fill="#0F766E" fillOpacity="0.16" stroke="#C49A45" strokeWidth="1" />
      </g>
    </svg>
  );
}

/**
 * Blueprint interactif du Hero :
 * Pont suspendu de Constantine (tracé animé), rocher, arches du Palais & formules
 */
export function ConstantineCatenaryCanvas() {
  const [cursor, setCursor] = useState({ x: 0.5, y: 0.5, active: false });

  const shiftX = (cursor.x - 0.5) * 20;
  const shiftY = (cursor.y - 0.5) * 14;
  const mathX = ((cursor.x - 0.5) * 4).toFixed(2);
  const mathY = (Math.cosh(Number(mathX) / 2.2) * 2.2).toFixed(2);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCursor({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          active: true,
        });
      }}
      onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
      className="relative h-full w-full overflow-hidden rounded-2xl border border-[#C49A45]/35 bg-gradient-to-br from-[#0A1A30] via-[#0B1E36] to-[#0D2B38] p-5 shadow-[0_24px_60px_-15px_rgba(4,12,24,0.8)]"
    >
      <KhatamPatternOverlay
        color="#C49A45"
        accentColor="#14B8A6"
        opacity={0.09}
        patternId="khatam-hero-canvas"
      />

      {/* Lueur zellige émeraude + or en fond */}
      <div
        aria-hidden="true"
        className="animate-ambient-orb pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#14B8A6]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-orb pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-[#D97757]/15 blur-3xl"
      />

      {/* En-tête technique */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#C49A45]/25 pb-3 font-mono text-[11px] text-[#E8C87D]">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#14B8A6] shadow-[0_0_8px_#14B8A6]" />
          CONSTANTINE · 36.365° N, 6.614° E
        </span>
        <span className="hidden rounded bg-[#14B8A6]/15 px-2 py-0.5 text-[#5EEAD4] sm:inline">
          y = a·cosh(x / a)
        </span>
      </div>

      {/* Gravure géométrique animée */}
      <svg
        viewBox="0 0 540 340"
        fill="none"
        className="relative z-10 mt-2 h-[270px] w-full sm:h-[310px]"
      >
        <defs>
          <linearGradient id="goldEmeraldLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#F3D689" stopOpacity="1" />
            <stop offset="100%" stopColor="#D97757" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="gorgeShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#081322" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Repère orthonormé fin */}
        <g stroke="#C49A45" strokeOpacity="0.14" strokeWidth="0.7">
          {[60, 120, 180, 240, 300].map((y) => (
            <line key={`h-${y}`} x1="20" y1={y} x2="520" y2={y} />
          ))}
          {[90, 180, 270, 360, 450].map((x) => (
            <line key={`v-${x}`} x1={x} y1="20" x2={x} y2="320" />
          ))}
        </g>

        {/* Silhouette abstraite du Rocher & des Gorges du Rhumel */}
        <path
          d="M20 324 L62 248 L122 252 L176 324 Z"
          fill="url(#gorgeShadow)"
          stroke="#14B8A6"
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />
        <path
          d="M364 324 L418 252 L478 248 L520 324 Z"
          fill="url(#gorgeShadow)"
          stroke="#D97757"
          strokeOpacity="0.24"
          strokeWidth="0.9"
        />

        {/* Galerie d'arches polylobées en arrière-plan */}
        <g
          transform={`translate(${shiftX * 0.35}, ${shiftY * 0.35})`}
          stroke="#14B8A6"
          strokeOpacity="0.28"
          strokeWidth="1.05"
        >
          {[60, 180, 300, 420].map((cx) => (
            <path
              key={cx}
              d={`M${cx - 52} 312 V264 C${cx - 52} 252 ${cx - 41} 248 ${cx - 32} 250 C${cx - 32} 238 ${cx - 19} 233 ${cx - 11} 239 C${cx - 7} 231 ${cx - 3} 228 ${cx} 234 C${cx + 3} 228 ${cx + 7} 231 ${cx + 11} 239 C${cx + 19} 233 ${cx + 32} 238 ${cx + 32} 250 C${cx + 41} 248 ${cx + 52} 252 ${cx + 52} 264 V312`}
            />
          ))}
        </g>

        {/* Pylônes & câbles du pont suspendu */}
        <g
          transform={`translate(${shiftX * 0.65}, ${shiftY * 0.5})`}
          stroke="#E8C87D"
          strokeWidth="1.25"
        >
          {/* Pylône gauche */}
          <path d="M104 312 V68 H124 V312" strokeOpacity="0.8" />
          <path d="M104 114 C104 102 124 102 124 114" stroke="#14B8A6" />
          <line x1="97" y1="68" x2="131" y2="68" strokeWidth="1.8" />

          {/* Pylône droit */}
          <path d="M416 312 V68 H436 V312" strokeOpacity="0.8" />
          <path d="M416 114 C416 102 436 102 436 114" stroke="#D97757" />
          <line x1="409" y1="68" x2="443" y2="68" strokeWidth="1.8" />

          {/* Tablier */}
          <line
            x1="24"
            y1="210"
            x2="516"
            y2="210"
            stroke="url(#goldEmeraldLine)"
            strokeWidth="2"
          />
          <line
            x1="24"
            y1="216"
            x2="516"
            y2="216"
            stroke="#C49A45"
            strokeOpacity="0.35"
            strokeWidth="0.9"
          />

          {/* Câble principal animé (tracé à l'ouverture) */}
          <path
            d="M24 176 Q72 142 114 76 C175 186 225 204 270 204 C315 204 365 186 426 76 Q468 142 516 176"
            stroke="url(#goldEmeraldLine)"
            strokeWidth="2.4"
            className="animate-draw-cable"
          />
          {/* Impulsion lumineuse qui circule sur la chaînette */}
          <path
            d="M24 176 Q72 142 114 76 C175 186 225 204 270 204 C315 204 365 186 426 76 Q468 142 516 176"
            stroke="#FAF7F0"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            className="animate-flow-arc"
          />

          {/* Suspentes & points échantillonnés */}
          {[
            { x: 144, y: 124 },
            { x: 174, y: 162 },
            { x: 204, y: 185 },
            { x: 237, y: 199 },
            { x: 270, y: 204 },
            { x: 303, y: 199 },
            { x: 336, y: 185 },
            { x: 366, y: 162 },
            { x: 396, y: 124 },
          ].map((pt, idx) => (
            <g key={pt.x}>
              <line
                x1={pt.x}
                y1={pt.y}
                x2={pt.x}
                y2="210"
                stroke={idx % 2 === 0 ? "#E8C87D" : "#5EEAD4"}
                strokeOpacity="0.55"
                strokeWidth="0.95"
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r="2.4"
                fill={idx % 2 === 0 ? "#F3D689" : "#5EEAD4"}
              />
            </g>
          ))}
        </g>

        {/* Cercles du Nombre d'Or & annotations mathématiques */}
        <g
          transform={`translate(${shiftX * -0.4}, ${shiftY * -0.4})`}
          stroke="#FAF7F0"
          strokeOpacity="0.16"
          strokeWidth="0.85"
          strokeDasharray="4 4"
        >
          <circle cx="270" cy="144" r="62" />
          <circle cx="270" cy="144" r="102" />
        </g>
        <text x="42" y="54" fill="#5EEAD4" fillOpacity="0.65" fontSize="11" fontFamily="monospace">
          ∫ cosh(t) dt = sinh(t)
        </text>
        <text x="392" y="54" fill="#F3D689" fillOpacity="0.65" fontSize="11" fontFamily="monospace">
          φ ≈ 1.61803…
        </text>

        {/* Point focal pulsant au sommet de la chaînette */}
        <circle cx="270" cy="204" r="6" fill="#14B8A6" className="animate-beacon-wave" />
        <circle cx="270" cy="204" r="3" fill="#FAF7F0" />
      </svg>

      {/* Légende mathématique temps réel */}
      <div className="relative z-10 mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#C49A45]/25 pt-3 font-mono text-[11px] text-[#E8C87D]">
        <span>
          {cursor.active
            ? `M(${mathX} ; ${mathY}) · D₈ zellige`
            : "Survolez pour animer la perspective géométrique"}
        </span>
        <span className="text-[#5EEAD4]/85">Daksi Abdeslam · 2024</span>
      </div>
    </div>
  );
}

type WilayaNode = {
  code: string;
  nameFr: string;
  nameAr: string;
  zoneFr: string;
  zoneAr: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  anchor: "start" | "middle" | "end";
  color: string;
  isHub?: boolean;
};

const EAST_ALGERIA_WILAYAS: WilayaNode[] = [
  // Littoral Méditerranéen
  { code: "06", nameFr: "Béjaïa", nameAr: "بجاية", zoneFr: "Littoral", zoneAr: "الساحل", x: 131, y: 84, dx: -9, dy: -6, anchor: "end", color: "#5EEAD4" },
  { code: "18", nameFr: "Jijel", nameAr: "جيجل", zoneFr: "Littoral", zoneAr: "الساحل", x: 202, y: 78, dx: 0, dy: -11, anchor: "middle", color: "#5EEAD4" },
  { code: "21", nameFr: "Skikda", nameAr: "سكيكدة", zoneFr: "Littoral", zoneAr: "الساحل", x: 316, y: 75, dx: 4, dy: -11, anchor: "middle", color: "#5EEAD4" },
  { code: "23", nameFr: "Annaba", nameAr: "عنابة", zoneFr: "Littoral", zoneAr: "الساحل", x: 401, y: 73, dx: 0, dy: -11, anchor: "middle", color: "#5EEAD4" },
  { code: "36", nameFr: "El Tarf", nameAr: "الطارف", zoneFr: "Littoral", zoneAr: "الساحل", x: 456, y: 82, dx: 9, dy: 11, anchor: "start", color: "#5EEAD4" },

  // Cœur Constantinois & Tell Est
  { code: "25", nameFr: "Constantine", nameAr: "قسنطينة", zoneFr: "Pôle Régional", zoneAr: "القطب الجهوي", x: 286, y: 113, dx: 0, dy: -18, anchor: "middle", color: "#F3D689", isHub: true },
  { code: "43", nameFr: "Mila", nameAr: "ميلة", zoneFr: "Tell Est", zoneAr: "التل الشرقي", x: 251, y: 106, dx: -9, dy: 3, anchor: "end", color: "#E8C87D" },
  { code: "24", nameFr: "Guelma", nameAr: "قالمة", zoneFr: "Tell Est", zoneAr: "التل الشرقي", x: 368, y: 105, dx: 9, dy: -2, anchor: "start", color: "#E8C87D" },
  { code: "41", nameFr: "Souk Ahras", nameAr: "سوق أهراس", zoneFr: "Tell Est", zoneAr: "التل الشرقي", x: 420, y: 119, dx: 9, dy: 4, anchor: "start", color: "#E8C87D" },
  { code: "19", nameFr: "Sétif", nameAr: "سطيف", zoneFr: "Hauts Plateaux", zoneAr: "الهضاب العليا", x: 166, y: 126, dx: -9, dy: -3, anchor: "end", color: "#E8C87D" },
  { code: "34", nameFr: "B.B. Arréridj", nameAr: "برج بوعريريج", zoneFr: "Hauts Plateaux", zoneAr: "الهضاب العليا", x: 101, y: 135, dx: 0, dy: -10, anchor: "middle", color: "#E8C87D" },

  // Hauts Plateaux & Aurès
  { code: "28", nameFr: "M’Sila", nameAr: "المسيلة", zoneFr: "Hauts Plateaux", zoneAr: "الهضاب العليا", x: 79, y: 163, dx: 9, dy: 4, anchor: "start", color: "#E8C87D" },
  { code: "04", nameFr: "O. El Bouaghi", nameAr: "أم البواقي", zoneFr: "Hauts Plateaux", zoneAr: "الهضاب العليا", x: 336, y: 150, dx: 9, dy: 3, anchor: "start", color: "#E8C87D" },
  { code: "05", nameFr: "Batna", nameAr: "باتنة", zoneFr: "Aurès", zoneAr: "الأوراس", x: 242, y: 174, dx: -9, dy: 4, anchor: "end", color: "#F59E0B" },
  { code: "40", nameFr: "Khenchela", nameAr: "خنشلة", zoneFr: "Aurès", zoneAr: "الأوراس", x: 339, y: 183, dx: 0, dy: 15, anchor: "middle", color: "#F59E0B" },
  { code: "12", nameFr: "Tébessa", nameAr: "تبسة", zoneFr: "Aurès & Est", zoneAr: "الشرق", x: 437, y: 185, dx: 9, dy: 4, anchor: "start", color: "#F59E0B" },

  // Portes du Sahara & Sud-Est
  { code: "07", nameFr: "Biskra", nameAr: "بسكرة", zoneFr: "Ziban / Sud-Est", zoneAr: "الزيبان والجنوب الشرقي", x: 198, y: 226, dx: -9, dy: 4, anchor: "end", color: "#E68A68" },
  { code: "57", nameFr: "El M’Ghair", nameAr: "المغير", zoneFr: "Sud-Est", zoneAr: "الجنوب الشرقي", x: 217, y: 294, dx: -9, dy: 4, anchor: "end", color: "#E68A68" },
  { code: "39", nameFr: "El Oued", nameAr: "الوادي", zoneFr: "Souf / Sud-Est", zoneAr: "وادي سوف", x: 311, y: 338, dx: 9, dy: 4, anchor: "start", color: "#E68A68" },
  { code: "55", nameFr: "Touggourt", nameAr: "تقرت", zoneFr: "Sud-Est", zoneAr: "الجنوب الشرقي", x: 231, y: 358, dx: -9, dy: 4, anchor: "end", color: "#E68A68" },
  { code: "30", nameFr: "Ouargla", nameAr: "ورقلة", zoneFr: "Sud-Est", zoneAr: "الجنوب الشرقي", x: 157, y: 444, dx: 9, dy: 4, anchor: "start", color: "#E68A68" },
];

/**
 * Carte géographique interactive de TOUT l'Est & Sud-Est algérien (21 wilayas)
 */
export function EasternAlgeriaMap({ isRtl }: { isRtl: boolean }) {
  const [selected, setSelected] = useState<WilayaNode>(EAST_ALGERIA_WILAYAS[5]); // Constantine par défaut
  const hub = EAST_ALGERIA_WILAYAS.find((w) => w.isHub)!;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#C49A45]/35 bg-gradient-to-b from-[#0A1A30] via-[#0C213B] to-[#081526] p-6 text-[#FAF7F0] shadow-[0_24px_60px_-20px_rgba(11,25,44,0.65)]">
      <KhatamPatternOverlay
        color="#C49A45"
        accentColor="#14B8A6"
        opacity={0.06}
        patternId="khatam-east-map"
      />

      {/* En-tête carte */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5EEAD4]">
            {isRtl ? "خريطة تفاعلية · 21 ولاية" : "Carte interactive · 21 wilayas"}
          </p>
          <h3 className="mt-1 text-base font-semibold text-[#FAF7F0]">
            {isRtl
              ? "الإشعاع الجهوي للشرق والجنوب الشرقي الجزائري"
              : "Tout l’Est & le Sud-Est algérien convergent vers Constantine"}
          </h3>
        </div>
        <span className="rounded-full border border-[#C49A45]/45 bg-[#C49A45]/15 px-3 py-1 font-mono text-[11px] text-[#F3D689]">
          {selected.code} · {isRtl ? selected.nameAr : selected.nameFr}
        </span>
      </div>

      {/* SVG Géographique de l'Est algérien */}
      <svg
        viewBox="0 0 560 490"
        fill="none"
        className="relative z-10 mt-3 h-[390px] w-full sm:h-[430px]"
      >
        <defs>
          <linearGradient id="medSea" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1D4E89" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0F766E" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="eastLand" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#12314F" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#102944" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#261F25" stopOpacity="0.58" />
          </linearGradient>
        </defs>

        {/* Mer Méditerranée */}
        <rect x="0" y="0" width="560" height="92" fill="url(#medSea)" />
        <text
          x="255"
          y="26"
          textAnchor="middle"
          fill="#5EEAD4"
          fillOpacity="0.65"
          fontSize="10.5"
          letterSpacing="3"
        >
          {isRtl ? "البحر الأبيض المتوسط" : "MER MÉDITERRANÉE"}
        </text>

        {/* Silhouette territoriale de l'Est & Sud-Est algérien */}
        <path
          d="M28 78 L86 79 L126 84 L132 76 L156 89 L198 76 L248 75 L281 58 L296 68 L316 78 L345 62 L374 75 L401 67 L424 76 L469 72 L488 68 L478 112 L456 154 L464 190 L432 238 L392 292 L386 352 L422 416 L448 476 L28 476 Z"
          fill="url(#eastLand)"
          stroke="#C49A45"
          strokeOpacity="0.42"
          strokeWidth="1.35"
        />

        {/* Séparateurs topographiques doux : Tell / Hauts Plateaux / Sud-Est */}
        <path
          d="M32 145 Q240 128 462 152"
          stroke="#5EEAD4"
          strokeOpacity="0.18"
          strokeDasharray="4 6"
          strokeWidth="1"
        />
        <path
          d="M32 220 Q235 205 436 228"
          stroke="#E68A68"
          strokeOpacity="0.22"
          strokeDasharray="4 6"
          strokeWidth="1"
        />

        {/* Étiquettes de zones géographiques */}
        <text x="42" y="106" fill="#5EEAD4" fillOpacity="0.45" fontSize="9" fontFamily="monospace">
          {isRtl ? "الشريط الساحلي" : "LITTORAL"}
        </text>
        <text x="42" y="205" fill="#F3D689" fillOpacity="0.45" fontSize="9" fontFamily="monospace">
          {isRtl ? "الهضاب العليا والأوراس" : "HAUTS PLATEAUX & AURÈS"}
        </text>
        <text x="42" y="340" fill="#E68A68" fillOpacity="0.55" fontSize="9" fontFamily="monospace">
          {isRtl ? "بوابة الصحراء والجنوب الشرقي" : "SUD-EST ALGÉRIEN"}
        </text>
        <text
          x="505"
          y="235"
          fill="#FAF7F0"
          fillOpacity="0.28"
          fontSize="10"
          letterSpacing="2"
          transform="rotate(90 505 235)"
        >
          {isRtl ? "الحدود الشرقية" : "FRONTIÈRE EST"}
        </text>

        {/* Arcs lumineux animés depuis chaque wilaya vers Constantine */}
        {EAST_ALGERIA_WILAYAS.filter((w) => !w.isHub).map((w) => {
          const isSelected = selected.code === w.code;
          const midX = (w.x + hub.x) / 2 + (w.x < hub.x ? -16 : 16);
          const midY = (w.y + hub.y) / 2 - 14;
          const d = `M${w.x} ${w.y} Q${midX} ${midY} ${hub.x} ${hub.y}`;

          return (
            <g key={`arc-${w.code}`}>
              <path
                d={d}
                stroke={isSelected ? "#F3D689" : w.color}
                strokeWidth={isSelected ? "2.1" : "1"}
                strokeOpacity={isSelected ? "0.95" : "0.32"}
              />
              <path
                d={d}
                stroke={isSelected ? "#FAF7F0" : w.color}
                strokeWidth={isSelected ? "1.6" : "0.9"}
                strokeOpacity={isSelected ? "0.9" : "0.55"}
                className="animate-flow-arc"
              />
            </g>
          );
        })}

        {/* Points interactifs des 21 wilayas */}
        {EAST_ALGERIA_WILAYAS.map((w) => {
          const isSelected = selected.code === w.code;
          if (w.isHub) {
            return (
              <g
                key={w.code}
                onMouseEnter={() => setSelected(w)}
                onClick={() => setSelected(w)}
                className="cursor-pointer"
              >
                <circle
                  cx={w.x}
                  cy={w.y}
                  r="14"
                  fill="#C49A45"
                  className="animate-beacon-wave"
                />
                <circle cx={w.x} cy={w.y} r="9" fill="#C49A45" fillOpacity="0.35" />
                <circle cx={w.x} cy={w.y} r="5.5" fill="#F3D689" stroke="#0B192C" strokeWidth="1.5" />
                <rect
                  x={w.x - 48}
                  y={w.y - 34}
                  width="96"
                  height="19"
                  rx="9.5"
                  fill="#0B192C"
                  stroke="#F3D689"
                  strokeWidth="1"
                />
                <text
                  x={w.x}
                  y={w.y - 21}
                  textAnchor="middle"
                  fill="#F3D689"
                  fontSize="10"
                  fontWeight="700"
                >
                  {isRtl ? "25 · قسنطينة" : "25 · Constantine"}
                </text>
              </g>
            );
          }

          return (
            <g
              key={w.code}
              onMouseEnter={() => setSelected(w)}
              onClick={() => setSelected(w)}
              className="cursor-pointer"
            >
              {isSelected && (
                <circle cx={w.x} cy={w.y} r="9" fill={w.color} fillOpacity="0.25" />
              )}
              <circle
                cx={w.x}
                cy={w.y}
                r={isSelected ? "4.8" : "3.3"}
                fill={isSelected ? "#FAF7F0" : w.color}
                stroke="#0B192C"
                strokeWidth="1"
              />
              <text
                x={w.x + w.dx}
                y={w.y + w.dy}
                textAnchor={w.anchor}
                fill={isSelected ? "#F3D689" : "#FAF7F0"}
                fillOpacity={isSelected ? "1" : "0.82"}
                fontSize={isSelected ? "10.5" : "9.5"}
                fontWeight={isSelected ? "700" : "500"}
              >
                {isRtl ? w.nameAr : w.nameFr}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Barre d'info interactive sur la wilaya survolée */}
      <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C49A45]/25 bg-[#081322]/85 px-4 py-3 text-xs">
        <div className="flex items-center gap-3">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold text-[#0B192C]"
            style={{ backgroundColor: selected.color }}
          >
            {selected.code}
          </span>
          <div>
            <p className="font-semibold text-[#FAF7F0]">
              {isRtl ? selected.nameAr : selected.nameFr}
            </p>
            <p className="text-[11px] text-[#FAF7F0]/65">
              {isRtl ? selected.zoneAr : selected.zoneFr}
            </p>
          </div>
        </div>
        <p className="text-[11px] text-[#E8C87D]">
          {isRtl
            ? "مرّر أو انقر على أي ولاية لاستكشاف الإشعاع الجهوي"
            : "Survolez ou cliquez une wilaya pour tracer sa liaison"}
        </p>
      </div>
    </div>
  );
}
