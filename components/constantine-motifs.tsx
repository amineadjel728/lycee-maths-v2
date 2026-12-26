"use client";

import { useState } from "react";

/**
 * Emblème architectural : étoile octogonale (Khatam) + Sigma mathématique
 */
export function LyceeEmblem({ className = "h-9 w-9" }: { className?: string }) {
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
        stroke="#C49A45"
        strokeWidth="1.2"
        rx="1.5"
      />
      <rect
        x="8"
        y="8"
        width="28"
        height="28"
        transform="rotate(45 22 22)"
        stroke="#C49A45"
        strokeWidth="1.2"
        rx="1.5"
      />
      <circle
        cx="22"
        cy="22"
        r="11"
        fill="#0B192C"
        stroke="#C49A45"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M27 16H17.5L23.5 22L17.5 28H27"
        stroke="#F7F4EC"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Motif géométrique subtil (pavage octogonal Khatam inspiré du zellige constantinois)
 */
export function KhatamPatternOverlay({
  color = "#C49A45",
  opacity = 0.08,
}: {
  color?: string;
  opacity?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id="khatam-constantine"
          width="72"
          height="72"
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke={color} strokeWidth="0.8">
            <rect x="20" y="20" width="32" height="32" />
            <rect
              x="20"
              y="20"
              width="32"
              height="32"
              transform="rotate(45 36 36)"
            />
            <circle cx="36" cy="36" r="6" strokeOpacity="0.6" />
            <path d="M0 36H13M59 36H72M36 0V13M36 59V72" strokeOpacity="0.5" />
            <circle cx="0" cy="0" r="4" strokeOpacity="0.4" />
            <circle cx="72" cy="0" r="4" strokeOpacity="0.4" />
            <circle cx="0" cy="72" r="4" strokeOpacity="0.4" />
            <circle cx="72" cy="72" r="4" strokeOpacity="0.4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#khatam-constantine)" />
    </svg>
  );
}

/**
 * Couronnement en arc polylobé inspiré des galeries du Palais d'Ahmed Bey
 */
export function AhmedBeyArchCrown({
  stroke = "#C49A45",
  className = "w-full h-14",
}: {
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 68"
      fill="none"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Cadre supérieur (Alfiz) */}
      <path
        d="M8 66V10H312V66"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity="0.35"
      />
      {/* Arc polylobé à 9 lobes symétriques + pointe outrepassée */}
      <path
        d="M18 66 C18 52 28 48 38 50 C36 37 49 30 61 35 C63 22 79 16 92 23 C98 11 116 8 128 16 C137 6 151 4 160 12 C169 4 183 6 192 16 C204 8 222 11 228 23 C241 16 257 22 259 35 C271 30 284 37 282 50 C292 48 302 52 302 66"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Double filet intérieur */}
      <path
        d="M28 66 C30 56 38 52 46 54 C46 42 58 37 69 41 C72 30 86 25 97 31 C104 20 120 18 131 25 C140 16 152 14 160 21 C168 14 180 16 189 25 C200 18 216 20 223 31 C234 25 248 30 251 41 C262 37 274 42 274 54 C282 52 290 56 292 66"
        stroke={stroke}
        strokeWidth="0.7"
        strokeOpacity="0.45"
      />
      {/* Rosaces géométriques dans les écoinçons */}
      <circle cx="30" cy="22" r="4.5" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.5" />
      <circle cx="30" cy="22" r="1.5" fill={stroke} fillOpacity="0.6" />
      <circle cx="290" cy="22" r="4.5" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.5" />
      <circle cx="290" cy="22" r="1.5" fill={stroke} fillOpacity="0.6" />
    </svg>
  );
}

/**
 * Frise continue d'arches polylobées façon galerie du Palais d'Ahmed Bey
 */
export function BeyArcadeDivider({
  stroke = "#C49A45",
}: {
  stroke?: string;
}) {
  return (
    <div className="mx-auto w-full overflow-hidden py-2" aria-hidden="true">
      <svg
        viewBox="0 0 1200 44"
        fill="none"
        className="h-9 w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <line
          x1="0"
          y1="42"
          x2="1200"
          y2="42"
          stroke={stroke}
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        {Array.from({ length: 10 }).map((_, i) => {
          const x = i * 120;
          return (
            <g key={i} transform={`translate(${x}, 0)`}>
              <path
                d="M6 42 C6 30 16 25 25 27 C25 16 37 11 46 16 C51 7 56 5 60 11 C64 5 69 7 74 16 C83 11 95 16 95 27 C104 25 114 30 114 42"
                stroke={stroke}
                strokeOpacity="0.45"
                strokeWidth="1.15"
              />
              <circle
                cx="60"
                cy="27"
                r="2.2"
                fill={stroke}
                fillOpacity="0.35"
              />
              <line
                x1="120"
                y1="14"
                x2="120"
                y2="42"
                stroke={stroke}
                strokeOpacity="0.22"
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
 * Blueprint interactif du Hero :
 * Courbe de la chaînette des ponts de Constantine + arches du Palais d'Ahmed Bey
 */
export function ConstantineCatenaryCanvas() {
  const [cursor, setCursor] = useState({ x: 0.5, y: 0.5, active: false });

  // Déplacement subtil au survol
  const shiftX = (cursor.x - 0.5) * 18;
  const shiftY = (cursor.y - 0.5) * 12;

  // Coordonnées mathématiques simulées le long de la chaînette y = a cosh(x / a)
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
      className="relative h-full w-full overflow-hidden rounded-2xl border border-[#C49A45]/25 bg-[#081322]/85 p-5 shadow-xl"
    >
      <KhatamPatternOverlay color="#C49A45" opacity={0.07} />

      {/* En-tête technique discret */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#C49A45]/20 pb-3 font-mono text-[11px] text-[#C49A45]/85">
        <span>CONSTANTINE · 36.365° N, 6.614° E</span>
        <span className="hidden sm:inline">y = a·cosh(x / a)</span>
      </div>

      {/* Gravure géométrique interactive */}
      <svg
        viewBox="0 0 540 340"
        fill="none"
        className="relative z-10 mt-2 h-[265px] w-full sm:h-[305px]"
      >
        <defs>
          <linearGradient id="goldGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C49A45" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#E6C57A" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C49A45" stopOpacity="0.2" />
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

        {/* Galerie d'arches polylobées en silhouette architecturale en arrière-plan */}
        <g
          transform={`translate(${shiftX * 0.35}, ${shiftY * 0.35})`}
          stroke="#C49A45"
          strokeOpacity="0.24"
          strokeWidth="1"
        >
          {[60, 180, 300, 420].map((cx) => (
            <path
              key={cx}
              d={`M${cx - 52} 312 V264 C${cx - 52} 252 ${cx - 41} 248 ${cx - 32} 250 C${cx - 32} 238 ${cx - 19} 233 ${cx - 11} 239 C${cx - 7} 231 ${cx - 3} 228 ${cx} 234 C${cx + 3} 228 ${cx + 7} 231 ${cx + 11} 239 C${cx + 19} 233 ${cx + 32} 238 ${cx + 32} 250 C${cx + 41} 248 ${cx + 52} 252 ${cx + 52} 264 V312`}
            />
          ))}
        </g>

        {/* Pylônes du pont suspendu */}
        <g
          transform={`translate(${shiftX * 0.65}, ${shiftY * 0.5})`}
          stroke="#E6C57A"
          strokeWidth="1.2"
        >
          {/* Pylône gauche */}
          <path d="M104 312 V68 H124 V312" strokeOpacity="0.7" />
          <path
            d="M104 114 C104 102 124 102 124 114"
            stroke="#C49A45"
            strokeOpacity="0.85"
          />
          <line x1="98" y1="68" x2="130" y2="68" strokeWidth="1.6" />

          {/* Pylône droit */}
          <path d="M416 312 V68 H436 V312" strokeOpacity="0.7" />
          <path
            d="M416 114 C416 102 436 102 436 114"
            stroke="#C49A45"
            strokeOpacity="0.85"
          />
          <line x1="410" y1="68" x2="442" y2="68" strokeWidth="1.6" />

          {/* Tablier du pont */}
          <line
            x1="24"
            y1="210"
            x2="516"
            y2="210"
            stroke="url(#goldGlow)"
            strokeWidth="1.7"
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

          {/* Câble principal : courbe de la chaînette */}
          <path
            d="M24 176 Q72 142 114 76 C175 186 225 204 270 204 C315 204 365 186 426 76 Q468 142 516 176"
            stroke="url(#goldGlow)"
            strokeWidth="2.1"
          />
          {/* Second câble en écho */}
          <path
            d="M24 184 Q72 152 114 86 C178 192 225 208 270 208 C315 208 362 192 426 86 Q468 152 516 184"
            stroke="#C49A45"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* Suspentes verticales (échantillonnage de la fonction) */}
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
          ].map((pt) => (
            <g key={pt.x}>
              <line
                x1={pt.x}
                y1={pt.y}
                x2={pt.x}
                y2="210"
                stroke="#C49A45"
                strokeOpacity="0.48"
                strokeWidth="0.9"
              />
              <circle cx={pt.x} cy={pt.y} r="2.1" fill="#E6C57A" />
            </g>
          ))}
        </g>

        {/* Cercles de construction géométrique (Nombre d'or) */}
        <g
          transform={`translate(${shiftX * -0.4}, ${shiftY * -0.4})`}
          stroke="#F7F4EC"
          strokeOpacity="0.14"
          strokeWidth="0.8"
          strokeDasharray="4 4"
        >
          <circle cx="270" cy="144" r="64" />
          <circle cx="270" cy="144" r="104" />
        </g>

        {/* Point focal au sommet de la courbe */}
        <circle cx="270" cy="204" r="5" fill="#C49A45" fillOpacity="0.25" />
        <circle cx="270" cy="204" r="2.5" fill="#F7F4EC" />
      </svg>

      {/* Légende mathématique en direct */}
      <div className="relative z-10 mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#C49A45]/20 pt-3 font-mono text-[11px] text-[#E6C57A]/80">
        <span>
          {cursor.active
            ? `P(${mathX} ; ${mathY}) · symétrie d’ordre 8`
            : "Déplacez le curseur pour explorer la géométrie"}
        </span>
        <span className="text-[#F7F4EC]/55">Daksi Abdeslam · 2024</span>
      </div>
    </div>
  );
}

/**
 * Carte géométrique du rayonnement Est & Sud-Est convergeant vers Constantine
 */
export function RegionalRayonnementMap({ isRtl }: { isRtl: boolean }) {
  const hubs = [
    { nameFr: "Béjaïa", nameAr: "بجاية", x: 118, y: 74 },
    { nameFr: "Sétif", nameAr: "سطيف", x: 158, y: 122 },
    { nameFr: "Skikda", nameAr: "سكيكدة", x: 256, y: 66 },
    { nameFr: "Annaba", nameAr: "عنابة", x: 326, y: 68 },
    { nameFr: "Guelma", nameAr: "قالمة", x: 306, y: 112 },
    { nameFr: "Tébessa", nameAr: "تبسة", x: 344, y: 174 },
    { nameFr: "Batna", nameAr: "باتنة", x: 222, y: 174 },
    { nameFr: "Biskra", nameAr: "بسكرة", x: 192, y: 226 },
    { nameFr: "Ouargla & Sud-Est", nameAr: "ورقلة والجنوب الشرقي", x: 252, y: 278 },
  ];

  const cx = 242;
  const cy = 112;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#C49A45]/30 bg-[#0B192C] p-6 text-[#F7F4EC]">
      <KhatamPatternOverlay color="#C49A45" opacity={0.06} />

      <div className="relative z-10 flex items-center justify-between text-xs text-[#E6C57A]">
        <span className="font-mono uppercase tracking-[0.16em]">
          {isRtl ? "الإشعاع الجهوي" : "Bassin Régional"}
        </span>
        <span className="rounded-full border border-[#C49A45]/40 bg-[#C49A45]/10 px-2.5 py-0.5 text-[11px]">
          {isRtl ? "الشرق والجنوب الشرقي" : "Est & Sud-Est"}
        </span>
      </div>

      <svg
        viewBox="0 0 420 310"
        fill="none"
        className="relative z-10 mt-3 h-[265px] w-full"
      >
        {/* Cercles concentriques radar */}
        <circle cx={cx} cy={cy} r="46" stroke="#C49A45" strokeOpacity="0.18" strokeDasharray="3 4" />
        <circle cx={cx} cy={cy} r="96" stroke="#C49A45" strokeOpacity="0.13" strokeDasharray="3 4" />
        <circle cx={cx} cy={cy} r="152" stroke="#C49A45" strokeOpacity="0.09" strokeDasharray="3 4" />

        {/* Arcs dorés convergeant vers Constantine */}
        {hubs.map((hub) => {
          const midX = (hub.x + cx) / 2 + (hub.y < cy ? -12 : 14);
          const midY = (hub.y + cy) / 2 - 14;
          return (
            <g key={hub.nameFr}>
              <path
                d={`M${hub.x} ${hub.y} Q${midX} ${midY} ${cx} ${cy}`}
                stroke="#C49A45"
                strokeWidth="1.2"
                strokeOpacity="0.55"
                strokeDasharray="4 4"
              />
              <circle cx={hub.x} cy={hub.y} r="3.5" fill="#E6C57A" />
              <text
                x={hub.x + (hub.x < cx ? -6 : 7)}
                y={hub.y + 4}
                textAnchor={hub.x < cx ? "end" : "start"}
                fill="#F7F4EC"
                fillOpacity="0.8"
                fontSize="10.5"
              >
                {isRtl ? hub.nameAr : hub.nameFr}
              </text>
            </g>
          );
        })}

        {/* Point phare : Constantine — Cité Daksi Abdeslam */}
        <circle cx={cx} cy={cy} r="14" fill="#C49A45" fillOpacity="0.2" />
        <circle cx={cx} cy={cy} r="7" fill="#C49A45" />
        <circle cx={cx} cy={cy} r="3" fill="#0B192C" />
        <text
          x={cx}
          y={cy - 18}
          textAnchor="middle"
          fill="#E6C57A"
          fontSize="11.5"
          fontWeight="600"
        >
          {isRtl ? "قسنطينة • ثانوية الرياضيات" : "Constantine • Lycée des Maths"}
        </text>
      </svg>

      <p className="relative z-10 mt-2 border-t border-[#C49A45]/20 pt-3 text-xs leading-relaxed text-[#F7F4EC]/70">
        {isRtl
          ? "يستقبل القطب الجهوي تلاميذ النخبة من ولايات الشرق والجنوب الشرقي عبر التوجيه بعد شهادة التعليم المتوسط."
          : "Le pôle fédère les meilleurs élèves de près d’une vingtaine de wilayas de l’Est et du Sud-Est, avec un accueil dédié en internat."}
      </p>
    </div>
  );
}
