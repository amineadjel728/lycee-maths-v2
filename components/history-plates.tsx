"use client";

import type { HistoryActId } from "@/lib/history-content";

const PLATE_PALETTE: Record<
  HistoryActId,
  { primary: string; secondary: string }
> = {
  mathematiques: { primary: "#173F5F", secondary: "#8C6223" },
  constantine: { primary: "#0E5A54", secondary: "#93542A" },
  "sadek-hamani": { primary: "#5C3A1B", secondary: "#9A6B22" },
  lycee: { primary: "#132944", secondary: "#0F6A62" },
};

function EngravingFrame({ accent }: { accent: string }) {
  return (
    <g>
      <rect
        x="14"
        y="14"
        width="392"
        height="302"
        stroke="#8C6223"
        strokeOpacity="0.48"
        strokeWidth="1"
      />
      <rect
        x="19"
        y="19"
        width="382"
        height="292"
        stroke={accent}
        strokeOpacity="0.22"
        strokeWidth="0.7"
      />
      {/* Repères de coins d'estampe */}
      <path d="M19 32 L32 19 M388 19 L401 32 M19 298 L32 311 M388 311 L401 298" stroke="#8C6223" strokeOpacity="0.4" strokeWidth="0.8" />
    </g>
  );
}

export function AntiqueEngravingPlate({
  stepId,
  actId,
  progress,
}: {
  stepId: string;
  actId: HistoryActId;
  progress: number;
}) {
  const p = Math.min(1, Math.max(0.2, progress));
  const { primary, secondary } = PLATE_PALETTE[actId];

  switch (stepId) {
    /* ==================== ACTE I : MATHÉMATIQUES ==================== */

    // 1. Euclide, compas & spirale d'or
    case "maths-1": {
      const spiralOff = 680 * (1 - p);
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />
          <g stroke={primary} strokeOpacity="0.1" strokeWidth="0.7">
            {[65, 125, 185, 245].map((y) => (
              <line key={y} x1="28" y1={y} x2="392" y2={y} />
            ))}
            {[80, 150, 220, 290, 360].map((x) => (
              <line key={x} x1={x} y1="28" x2={x} y2="302" />
            ))}
          </g>

          {/* Rectangles d'or */}
          <g stroke={secondary} strokeOpacity={0.35 + p * 0.45} strokeWidth="1.2">
            <rect x="65" y="64" width="290" height="180" />
            <line x1="245" y1="64" x2="245" y2="244" />
            <line x1="245" y1="175" x2="355" y2="175" />
            <line x1="288" y1="175" x2="288" y2="244" />
            <line x1="245" y1="201" x2="288" y2="201" />
          </g>

          {/* Spirale de Fibonacci */}
          <path
            d="M65 244 A180 180 0 0 1 245 64 A110 110 0 0 1 355 174 A68 68 0 0 1 287 242 A42 42 0 0 1 245 200 A26 26 0 0 1 271 174"
            stroke={primary}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="680"
            strokeDashoffset={spiralOff}
          />

          {/* Compas d'Euclide gravé */}
          <g stroke={primary} strokeOpacity="0.65" strokeWidth="1.3">
            <circle cx="115" cy="94" r="6" fill="#F3E7CE" />
            <line x1="112" y1="100" x2="88" y2="188" />
            <line x1="118" y1="100" x2="146" y2="188" />
            <path d="M84 164 A48 48 0 0 0 150 164" stroke={secondary} strokeDasharray="3 3" />
          </g>

          <text x="210" y="45" textAnchor="middle" fill={primary} fontSize="11.5" fontFamily="monospace">
            EUCLIDE · φ = (1 + √5) / 2 ≈ 1.618
          </text>
          <text x="210" y="286" textAnchor="middle" fill={secondary} fontSize="10.5" fontFamily="monospace">
            2 · 3 · 5 · 7 · 11 · 13 · 17 · 19 · 23 …
          </text>
        </svg>
      );
    }

    // 2. Al-Khwarizmi : Complétion du carré & Balance d'Al-Jabr
    case "maths-2": {
      const curveOff = 380 * (1 - p);
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Méthode géométrique d'Al-Khwarizmi : x² + 10x = 39 */}
          <g transform="translate(52, 62)">
            <rect x="0" y="0" width="96" height="96" fill={primary} fillOpacity="0.09" stroke={primary} strokeWidth="1.5" />
            <text x="48" y="53" textAnchor="middle" fill={primary} fontSize="14" fontFamily="Georgia, serif" fontStyle="italic">
              x²
            </text>

            <rect x="96" y="0" width="44" height="96" fill={secondary} fillOpacity="0.12" stroke={secondary} strokeWidth="1.2" />
            <text x="118" y="53" textAnchor="middle" fill={secondary} fontSize="11" fontFamily="monospace">
              (b/2)x
            </text>

            <rect x="0" y="96" width="96" height="44" fill={secondary} fillOpacity="0.12" stroke={secondary} strokeWidth="1.2" />
            <text x="48" y="122" textAnchor="middle" fill={secondary} fontSize="11" fontFamily="monospace">
              (b/2)x
            </text>

            <rect
              x="96"
              y="96"
              width="44"
              height="44"
              fill={primary}
              fillOpacity={0.12 * p}
              stroke={primary}
              strokeDasharray="4 3"
              strokeWidth="1.3"
            />
            <text x="118" y="122" textAnchor="middle" fill={primary} fontSize="10" fontFamily="monospace">
              (b/2)²
            </text>
          </g>

          {/* Balance d'Al-Jabr (équilibre de l'équation) */}
          <g transform="translate(295, 118)" stroke={secondary} strokeWidth="1.3">
            <line x1="0" y1="-44" x2="0" y2="62" />
            <line x1="-30" y1="62" x2="30" y2="62" strokeWidth="1.8" />
            <g transform={`rotate(${(1 - p) * 10})`}>
              <line x1="-54" y1="-34" x2="54" y2="-34" stroke={primary} strokeWidth="1.6" />
              <line x1="-54" y1="-34" x2="-66" y2="4" />
              <line x1="-54" y1="-34" x2="-42" y2="4" />
              <path d="M-70 4 Q-54 18 -38 4 Z" fill={primary} fillOpacity="0.15" />
              <line x1="54" y1="-34" x2="42" y2="4" />
              <line x1="54" y1="-34" x2="66" y2="4" />
              <path d="M38 4 Q54 18 70 4 Z" fill={secondary} fillOpacity="0.18" />
            </g>
            <circle cx="0" cy="-34" r="3.5" fill={primary} />
          </g>

          {/* Parabole quadratique tracée en bas */}
          <line x1="56" y1="268" x2="364" y2="268" stroke={secondary} strokeOpacity="0.45" strokeWidth="1" />
          <path
            d="M84 268 Q210 198 336 268"
            stroke={primary}
            strokeWidth="2.1"
            strokeDasharray="380"
            strokeDashoffset={curveOff}
          />

          <text x="210" y="42" textAnchor="middle" fill={primary} fontSize="11.5" fontFamily="monospace">
            AL-KHWARIZMI · AL-JABR WA AL-MUQABALA
          </text>
          <text x="210" y="294" textAnchor="middle" fill={secondary} fontSize="11" fontFamily="monospace">
            x² + bx + c = 0 · Δ = b² − 4ac
          </text>
        </svg>
      );
    }

    // 3. Analyse, Cercle complexe d'Euler & sinusoïde
    case "maths-3": {
      const angleDeg = -p * 180;
      const waveOff = 440 * (1 - p);
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Cercle trigonométrique complexe */}
          <g transform="translate(132, 162)">
            <line x1="-88" y1="0" x2="88" y2="0" stroke={secondary} strokeOpacity="0.55" strokeWidth="1" />
            <line x1="0" y1="-88" x2="0" y2="88" stroke={secondary} strokeOpacity="0.55" strokeWidth="1" />
            <circle r="66" stroke={primary} strokeWidth="1.6" />
            <circle r="66" stroke={secondary} strokeDasharray="3 5" strokeWidth="0.9" />
            <text x="72" y="-6" fill={secondary} fontSize="10" fontFamily="monospace">+1</text>
            <text x="-84" y="-6" fill={primary} fontSize="10" fontFamily="monospace">−1</text>
            <text x="6" y="-72" fill={secondary} fontSize="10" fontFamily="monospace">+i</text>

            {/* Vecteur e^(iθ) qui balaie jusqu'à π */}
            <g transform={`rotate(${angleDeg})`}>
              <line x1="0" y1="0" x2="66" y2="0" stroke={primary} strokeWidth="2.2" />
              <circle cx="66" cy="0" r="4.5" fill={secondary} stroke={primary} strokeWidth="1.2" />
            </g>
            <circle cx="0" cy="0" r="3" fill={primary} />
          </g>

          {/* Courbe sinusoïdale + tangente (calcul différentiel) */}
          <g transform="translate(232, 162)">
            <line x1="0" y1="0" x2="152" y2="0" stroke={secondary} strokeOpacity="0.5" strokeWidth="1" />
            <line x1="0" y1="-72" x2="0" y2="72" stroke={secondary} strokeOpacity="0.5" strokeWidth="1" />
            <path
              d="M0 0 C22 -64, 52 -64, 74 0 C96 64, 126 64, 148 0"
              stroke={primary}
              strokeWidth="2.3"
              strokeDasharray="440"
              strokeDashoffset={waveOff}
            />
            {/* Aire d'intégrale hachurée */}
            <path
              d="M0 0 C22 -64, 52 -64, 74 0 Z"
              fill={primary}
              fillOpacity={0.12 * p}
            />
            {/* Droite tangente */}
            <line x1="18" y1="-56" x2="62" y2="-40" stroke={secondary} strokeWidth="1.4" strokeDasharray="4 2" />
          </g>

          <text x="210" y="46" textAnchor="middle" fill={primary} fontSize="12.5" fontFamily="monospace" fontWeight="700">
            e^(iπ) + 1 = 0
          </text>
          <text x="210" y="290" textAnchor="middle" fill={secondary} fontSize="10.5" fontFamily="monospace">
            ∫ f(x) dx · f′(x) = lim (f(x+h)−f(x))/h
          </text>
        </svg>
      );
    }

    // 4. XXe-XXIe : Machine de Turing, Graphe & Récurrence
    case "maths-4": {
      const edgeOff = 360 * (1 - p);
      const bits = ["1", "0", "1", "1", "0", "1", "0", "1"];
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Ruban de Turing en haut */}
          <g transform="translate(50, 56)">
            {bits.map((b, i) => (
              <g key={i} transform={`translate(${i * 40}, 0)`}>
                <rect
                  x="0"
                  y="0"
                  width="36"
                  height="32"
                  fill={i === Math.min(7, Math.floor(p * 7.9)) ? primary : "#FAF3E3"}
                  fillOpacity={i === Math.min(7, Math.floor(p * 7.9)) ? 0.18 : 0.7}
                  stroke={secondary}
                  strokeWidth="1.1"
                />
                <text x="18" y="21" textAnchor="middle" fill={primary} fontSize="12" fontFamily="monospace" fontWeight="700">
                  {b}
                </text>
              </g>
            ))}
          </g>

          {/* Réseau / Graphe algorithmique & IA */}
          <g stroke={primary} strokeWidth="1.4" strokeDasharray="360" strokeDashoffset={edgeOff}>
            <line x1="88" y1="140" x2="210" y2="124" />
            <line x1="88" y1="140" x2="210" y2="180" />
            <line x1="88" y1="216" x2="210" y2="180" />
            <line x1="88" y1="216" x2="210" y2="236" />
            <line x1="210" y1="124" x2="332" y2="152" />
            <line x1="210" y1="180" x2="332" y2="152" />
            <line x1="210" y1="180" x2="332" y2="212" />
            <line x1="210" y1="236" x2="332" y2="212" />
          </g>

          {[
            { x: 88, y: 140, lbl: "x₁" },
            { x: 88, y: 216, lbl: "x₂" },
            { x: 210, y: 124, lbl: "h₁" },
            { x: 210, y: 180, lbl: "h₂" },
            { x: 210, y: 236, lbl: "h₃" },
            { x: 332, y: 152, lbl: "y₁" },
            { x: 332, y: 212, lbl: "y₂" },
          ].map((node) => (
            <g key={node.lbl}>
              <circle cx={node.x} cy={node.y} r="13" fill="#FAF3E3" stroke={primary} strokeWidth="1.5" />
              <text x={node.x} y={node.y + 4} textAnchor="middle" fill={secondary} fontSize="10.5" fontFamily="monospace" fontWeight="700">
                {node.lbl}
              </text>
            </g>
          ))}

          <text x="210" y="290" textAnchor="middle" fill={primary} fontSize="11" fontFamily="monospace">
            TURING · RSA (p·q) · ∀n∈ℕ, P(n)⇒P(n+1)
          </text>
        </svg>
      );
    }

    /* ==================== ACTE II : CONSTANTINE ==================== */

    // 5. Ibn al-Qunfudh al-Qusantini : Astrolabe céleste détaillé
    case "const-1": {
      const rot = p * 120;
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Anneau de suspension de l'astrolabe */}
          <circle cx="210" cy="48" r="10" stroke={secondary} strokeWidth="1.6" />
          <path d="M196 66 Q210 54 224 66" stroke={secondary} strokeWidth="1.5" />

          {/* Disque gradué principal */}
          <g transform="translate(210, 168)">
            <circle r="102" stroke={primary} strokeWidth="2" />
            <circle r="92" stroke={secondary} strokeWidth="1" />
            <circle r="66" stroke={primary} strokeOpacity="0.45" strokeDasharray="3 4" />
            <circle r="38" stroke={secondary} strokeOpacity="0.55" />

            {/* Graduations de 15 en 15 degrés */}
            {Array.from({ length: 24 }).map((_, i) => (
              <line
                key={i}
                x1="0"
                y1="-92"
                x2="0"
                y2="-102"
                stroke={secondary}
                strokeWidth={i % 3 === 0 ? "1.5" : "0.8"}
                transform={`rotate(${i * 15})`}
              />
            ))}

            {/* Araignée rotative (Rete) & alidade */}
            <g transform={`rotate(${rot})`}>
              <circle cy="-24" r="46" stroke={primary} strokeWidth="1.4" />
              <line x1="-88" y1="0" x2="88" y2="0" stroke={secondary} strokeWidth="1.6" />
              <line x1="0" y1="-88" x2="0" y2="88" stroke={primary} strokeOpacity="0.5" strokeWidth="1" />
              {/* Pointeurs d'étoiles */}
              <polygon points="48,-24 41,-19 45,-28" fill={primary} />
              <polygon points="-50,22 -42,18 -46,27" fill={secondary} />
              <circle cx="0" cy="-70" r="3.5" fill={secondary} />
              <circle cx="62" cy="0" r="3.5" fill={primary} />
            </g>

            <circle r="6" fill="#FAF3E3" stroke={primary} strokeWidth="1.8" />
          </g>

          <text x="210" y="295" textAnchor="middle" fill={primary} fontSize="10.5" fontFamily="monospace">
            IBN AL-QUNFUDH AL-QUSANTINI · 1339 – 1407
          </text>
        </svg>
      );
    }

    // 6. Palais d'Ahmed Bey : Arcades polylobées & Zellige D8
    case "const-2": {
      const spin = p * 45;
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Grande arcade polylobée & colonnes de marbre */}
          <g stroke={secondary} strokeWidth="1.5">
            <rect x="64" y="138" width="12" height="132" fill={secondary} fillOpacity="0.1" />
            <rect x="344" y="138" width="12" height="132" fill={secondary} fillOpacity="0.1" />
            <rect x="58" y="132" width="24" height="7" fill={secondary} fillOpacity="0.2" />
            <rect x="338" y="132" width="24" height="7" fill={secondary} fillOpacity="0.2" />
            <line x1="48" y1="270" x2="372" y2="270" strokeWidth="1.8" />

            <path
              d="M70 132 C70 108, 92 98, 112 106 C116 80, 144 68, 166 82 C178 58, 200 50, 210 62 C220 50, 242 58, 254 82 C276 68, 304 80, 308 106 C328 98, 350 108, 350 132"
              stroke={primary}
              strokeWidth="2.1"
            />
          </g>

          {/* Rosace octogonale Khatam au centre (symétrie D8) */}
          <g transform={`translate(210, 182) rotate(${spin})`}>
            <rect x="-46" y="-46" width="92" height="92" fill={primary} fillOpacity="0.07" stroke={primary} strokeWidth="1.5" />
            <rect
              x="-46"
              y="-46"
              width="92"
              height="92"
              transform="rotate(45)"
              fill={secondary}
              fillOpacity="0.08"
              stroke={secondary}
              strokeWidth="1.5"
            />
            <circle r="24" stroke={primary} strokeWidth="1.2" strokeDasharray="3 3" />
            <circle r="9" fill={secondary} fillOpacity="0.3" stroke={primary} strokeWidth="1.2" />
          </g>

          {/* 8 axes de symétrie discrets */}
          <g transform="translate(210, 182)" stroke={primary} strokeOpacity="0.2" strokeDasharray="2 4">
            {[0, 45, 90, 135].map((deg) => (
              <line key={deg} x1="-68" y1="0" x2="68" y2="0" transform={`rotate(${deg})`} />
            ))}
          </g>

          <text x="210" y="295" textAnchor="middle" fill={primary} fontSize="10.5" fontFamily="monospace">
            PALAIS D’AHMED BEY · SYMÉTRIE DIÉDRALE D₈
          </text>
        </svg>
      );
    }

    // 7. Gorges du Rhumel & Pont suspendu de Sidi M'Cid
    case "const-3": {
      const cableOff = 560 * (1 - p);
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Parois rocheuses des gorges du Rhumel */}
          <path d="M26 286 L58 176 L104 184 L132 286 Z" fill={secondary} fillOpacity="0.14" stroke={secondary} strokeWidth="1.2" />
          <path d="M288 286 L316 184 L362 176 L394 286 Z" fill={secondary} fillOpacity="0.14" stroke={secondary} strokeWidth="1.2" />
          {/* Rivière au fond du ravin */}
          <path d="M150 278 Q180 270 210 278 Q240 286 270 278" stroke={primary} strokeOpacity="0.6" strokeWidth="1.5" />

          {/* Pylônes jumeaux */}
          <g stroke={primary} strokeWidth="1.6">
            <rect x="86" y="88" width="16" height="104" fill="#F3E7CE" />
            <rect x="318" y="88" width="16" height="104" fill="#F3E7CE" />
            <line x1="80" y1="88" x2="108" y2="88" strokeWidth="2" />
            <line x1="312" y1="88" x2="340" y2="88" strokeWidth="2" />
          </g>

          {/* Tablier du pont */}
          <line x1="28" y1="184" x2="392" y2="184" stroke={secondary} strokeWidth="2.4" />
          <line x1="28" y1="190" x2="392" y2="190" stroke={secondary} strokeOpacity="0.45" strokeWidth="1" />

          {/* Chaînette hyperbolique animée */}
          <path
            d="M28 156 Q62 134 94 92 C140 166 175 178 210 178 C245 178 280 166 326 92 Q358 134 392 156"
            stroke={primary}
            strokeWidth="2.5"
            strokeDasharray="560"
            strokeDashoffset={cableOff}
          />

          {/* Suspentes verticales */}
          {[122, 150, 180, 210, 240, 270, 298].map((x, idx) => {
            const norm = (x - 210) / 116;
            const y = 178 - Math.pow(norm, 2) * 82;
            return (
              <line
                key={x}
                x1={x}
                y1={y}
                x2={x}
                y2="184"
                stroke={secondary}
                strokeOpacity={p > idx * 0.1 ? 0.78 : 0.15}
                strokeWidth="1.1"
              />
            );
          })}

          <text x="210" y="54" textAnchor="middle" fill={primary} fontSize="11.5" fontFamily="monospace" fontWeight="700">
            y = a · cosh(x / a)
          </text>
          <text x="210" y="302" textAnchor="middle" fill={secondary} fontSize="10" fontFamily="monospace">
            PONT SIDI M’CID · 175 M AU-DESSUS DU RHUMEL
          </text>
        </svg>
      );
    }

    /* ==================== ACTE III : SADEK HAMANI ==================== */

    // 8. Constantine réformiste : Aube sur le Rocher & Lanterne du savoir
    case "sadek-1": {
      const rayLen = 28 + p * 34;
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Rayons de l'aube intellectuelle */}
          <g transform="translate(210, 166)" stroke={secondary} strokeOpacity="0.48" strokeWidth="1.1">
            {[-75, -50, -25, 0, 25, 50, 75].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="-42"
                x2="0"
                y2={-42 - rayLen}
                transform={`rotate(${deg})`}
              />
            ))}
          </g>

          {/* Lanterne traditionnelle constantinoise au centre */}
          <g transform="translate(210, 152)" stroke={primary} strokeWidth="1.5">
            <circle cy="-52" r="6" />
            <path d="M-24 -26 Q0 -48 24 -26 Z" fill={secondary} fillOpacity="0.2" />
            <rect x="-20" y="-26" width="40" height="58" fill="#FAF3E3" />
            <path d="M-12 32 V-10 C-12 -20 12 -20 12 -10 V32" stroke={secondary} />
            {/* Flamme centrale */}
            <path
              d="M0 14 C-7 6 -6 -6 0 -14 C6 -6 7 6 0 14 Z"
              fill={secondary}
              fillOpacity={0.35 + p * 0.45}
            />
            <path d="M-24 32 L24 32 L16 44 L-16 44 Z" fill={primary} fillOpacity="0.14" />
          </g>

          {/* Silhouette du Rocher & horizon */}
          <path d="M36 254 L106 226 L168 232 L210 218 L256 232 L318 224 L384 254" stroke={primary} strokeWidth="1.6" />
          <line x1="36" y1="254" x2="384" y2="254" stroke={secondary} strokeOpacity="0.6" strokeWidth="1.2" />

          <text x="210" y="290" textAnchor="middle" fill={primary} fontSize="11" fontFamily="monospace">
            CONSTANTINE · ÉVEIL ÉDUCATIF & SAVOIR
          </text>
        </svg>
      );
    }

    // 9. Directeur de l'école El Tarbiya wa El Taâlim
    case "sadek-2": {
      const inkOff = 520 * (1 - p);
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Arche d'honneur */}
          <path
            d="M84 268 V126 C84 82, 138 56, 210 56 C282 56, 336 82, 336 126 V268"
            stroke={secondary}
            strokeWidth="1.5"
          />
          <path
            d="M98 268 V130 C98 94, 146 70, 210 70 C274 70, 322 94, 322 130 V268"
            stroke={primary}
            strokeOpacity="0.4"
            strokeDasharray="4 4"
          />

          {/* Grand livre ouvert */}
          <g transform="translate(210, 174)">
            <path
              d="M0 36 C-24 22 -64 22 -88 32 V-34 C-64 -44 -24 -44 0 -28 C24 -44 64 -44 88 -34 V32 C64 22 24 22 0 36 Z"
              fill="#FAF3E3"
              stroke={primary}
              strokeWidth="1.8"
            />
            <line x1="0" y1="-28" x2="0" y2="36" stroke={secondary} strokeWidth="1.4" />
            {[-14, -4, 6, 16].map((y, idx) => (
              <g key={y} stroke={primary} strokeOpacity={p > idx * 0.2 ? 0.72 : 0.2} strokeWidth="1.2">
                <line x1="-70" y1={y} x2="-16" y2={y} />
                <line x1="16" y1={y} x2="70" y2={y} />
              </g>
            ))}
          </g>

          {/* Ruban d'encre calligraphique */}
          <path
            d="M62 248 Q135 232 210 248 Q285 264 358 248"
            stroke={secondary}
            strokeWidth="1.8"
            strokeDasharray="520"
            strokeDashoffset={inkOff}
          />

          <text x="210" y="114" textAnchor="middle" fill={primary} fontSize="15" fontFamily="Georgia, serif" fontStyle="italic">
            El Tarbiya wa El Taâlim
          </text>
          <text x="210" y="294" textAnchor="middle" fill={secondary} fontSize="10.5" fontFamily="monospace">
            SADEK HAMANI · RIGUEUR & TRANSMISSION
          </text>
        </svg>
      );
    }

    // 10. Du CEM Daksi au Pôle Régional (Arche de transmission)
    case "sadek-3": {
      const bridgeOff = 360 * (1 - p);
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Portique d'archive à gauche (CEM historique) */}
          <g transform="translate(54, 148)" stroke={primary} strokeWidth="1.4">
            <rect x="0" y="0" width="94" height="96" fill={primary} fillOpacity="0.06" />
            <path d="M18 96 V44 C18 28 42 28 42 44 V96" />
            <path d="M52 96 V44 C52 28 76 28 76 44 V96" />
            <polygon points="-6,0 47,-26 100,0" fill={secondary} fillOpacity="0.16" />
            <text x="47" y="116" textAnchor="middle" fill={primary} fontSize="9.5" fontFamily="monospace">
              CEM DAKSI
            </text>
          </g>

          {/* Pôle Régional contemporain à droite */}
          <g transform="translate(272, 132)" stroke={secondary} strokeWidth="1.5">
            <rect x="0" y="16" width="94" height="96" fill={secondary} fillOpacity="0.08" />
            <rect x="25" y="34" width="44" height="44" stroke={primary} />
            <rect x="25" y="34" width="44" height="44" transform="rotate(45 47 56)" stroke={secondary} />
            <circle cx="47" cy="56" r="10" fill={primary} fillOpacity="0.15" stroke={primary} />
            <text x="47" y="132" textAnchor="middle" fill={secondary} fontSize="9.5" fontFamily="monospace">
              LYCÉE 2024
            </text>
          </g>

          {/* Arc lumineux de continuité reliant passé et futur */}
          <path
            d="M101 118 Q210 32 319 124"
            stroke={primary}
            strokeWidth="2.4"
            strokeDasharray="360"
            strokeDashoffset={bridgeOff}
          />
          <circle cx="210" cy="76" r="5" fill={secondary} />

          <text x="210" y="296" textAnchor="middle" fill={primary} fontSize="10.5" fontFamily="monospace">
            CITÉ DAKSI ABDESLAM · CONTINUITÉ D’UN NOM
          </text>
        </svg>
      );
    }

    /* ==================== ACTE IV : LE LYCÉE ==================== */

    // 11. Inauguration 3 Octobre 2024 : Sceau officiel & Équerre/Compas
    case "lycee-1": {
      const rot = p * 45;
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Cercles concentriques de sceau institutionnel */}
          <g transform="translate(210, 154)">
            <circle r="92" stroke={primary} strokeWidth="1.5" />
            <circle r="84" stroke="#8C6223" strokeDasharray="4 4" strokeWidth="1.1" />
            <g transform={`rotate(${rot})`}>
              <rect x="-46" y="-46" width="92" height="92" fill={secondary} fillOpacity="0.12" stroke={secondary} strokeWidth="1.5" />
              <rect
                x="-46"
                y="-46"
                width="92"
                height="92"
                transform="rotate(45)"
                fill="#C49A45"
                fillOpacity="0.12"
                stroke="#8C6223"
                strokeWidth="1.5"
              />
            </g>
            <circle r="28" fill="#0B192C" stroke="#C49A45" strokeWidth="2" />
            <path d="M10 -12 H-10 L2 0 L-10 12 H10" stroke="#FAF3E3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Cartouche de date officielle */}
          <rect x="112" y="264" width="196" height="28" rx="6" fill="#0B192C" fillOpacity="0.08" stroke="#8C6223" strokeWidth="1.1" />
          <text x="210" y="282" textAnchor="middle" fill={primary} fontSize="11.5" fontFamily="monospace" fontWeight="700">
            03 · OCTOBRE · 2024
          </text>
        </svg>
      );
    }

    // 12. 22 Wilayas convergeant vers Constantine
    case "lycee-2": {
      const rayOff = 420 * (1 - p);
      const cities = [
        { x: 64, y: 74, label: "Béjaïa" },
        { x: 132, y: 48, label: "Jijel" },
        { x: 298, y: 50, label: "Annaba" },
        { x: 358, y: 108, label: "Tébessa" },
        { x: 342, y: 234, label: "Illizi" },
        { x: 266, y: 258, label: "El Oued" },
        { x: 138, y: 254, label: "Ouargla" },
        { x: 74, y: 204, label: "Biskra" },
        { x: 58, y: 138, label: "Sétif" },
      ];
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Cercles radar régionaux */}
          <circle cx="210" cy="154" r="54" stroke={secondary} strokeOpacity="0.22" strokeDasharray="3 4" />
          <circle cx="210" cy="154" r="98" stroke="#8C6223" strokeOpacity="0.22" strokeDasharray="3 5" />

          {cities.map((pt) => (
            <g key={pt.label}>
              <path
                d={`M${pt.x} ${pt.y} Q${(pt.x + 210) / 2} ${(pt.y + 154) / 2 - 12} 210 154`}
                stroke={secondary}
                strokeOpacity="0.6"
                strokeWidth="1.4"
                strokeDasharray="420"
                strokeDashoffset={rayOff}
              />
              <circle cx={pt.x} cy={pt.y} r="3.6" fill="#9A6B22" />
              <text x={pt.x} y={pt.y - 8} textAnchor="middle" fill={primary} fontSize="9.5" fontFamily="monospace">
                {pt.label}
              </text>
            </g>
          ))}

          <circle cx="210" cy="154" r="16" fill="#0B192C" stroke="#C49A45" strokeWidth="2" />
          <text x="210" y="158" textAnchor="middle" fill="#F3D689" fontSize="10" fontFamily="monospace" fontWeight="700">
            25
          </text>

          <text x="210" y="294" textAnchor="middle" fill={primary} fontSize="10.5" fontFamily="monospace" fontWeight="700">
            22 WILAYAS · EST & SUD-EST ALGÉRIEN
          </text>
        </svg>
      );
    }

    // 13. 1re Place Inter-Lycées & Olympiades
    case "lycee-3":
    default: {
      const starScale = 0.75 + p * 0.25;
      return (
        <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
          <EngravingFrame accent={primary} />

          {/* Couronne de laurier gravée autour du trophée */}
          <path
            d="M148 228 C108 202, 102 142, 134 94"
            stroke={secondary}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M272 228 C312 202, 318 142, 286 94"
            stroke={secondary}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {[118, 146, 174, 200].map((y, idx) => (
            <g key={y} fill={secondary} fillOpacity={p > idx * 0.18 ? 0.3 : 0.08} stroke={secondary} strokeWidth="1">
              <ellipse cx={124 - (idx === 1 ? 6 : 0)} cy={y} rx="9" ry="4" transform={`rotate(-32 ${124} ${y})`} />
              <ellipse cx={296 + (idx === 1 ? 6 : 0)} cy={y} rx="9" ry="4" transform={`rotate(32 ${296} ${y})`} />
            </g>
          ))}

          {/* Coupe / Trophée central */}
          <g transform="translate(210, 152)" stroke={primary} strokeWidth="1.8">
            <path
              d="M-42 -58 H42 C42 -12, 24 12, 0 12 C-24 12, -42 -12, -42 -58 Z"
              fill="#C49A45"
              fillOpacity="0.2"
            />
            <path d="M-42 -46 C-66 -46, -66 -12, -36 -8" />
            <path d="M42 -46 C66 -46, 66 -12, 36 -8" />
            <line x1="0" y1="12" x2="0" y2="52" strokeWidth="2.4" />
            <path d="M-32 52 H32 L40 68 H-40 Z" fill={primary} fillOpacity="0.14" />

            {/* Étoile N°1 au cœur du trophée */}
            <g transform={`translate(0, -26) scale(${starScale})`}>
              <polygon
                points="0,-16 4.5,-5 16,-5 6.8,2.2 10.2,13.5 0,6.8 -10.2,13.5 -6.8,2.2 -16,-5 -4.5,-5"
                fill="#C49A45"
                stroke={primary}
                strokeWidth="1.1"
              />
            </g>
          </g>

          <text x="210" y="262" textAnchor="middle" fill={primary} fontSize="12" fontFamily="monospace" fontWeight="700">
            ★ N°1 · FINALE WILAYA INTER-LYCÉES
          </text>
          <text x="210" y="286" textAnchor="middle" fill={secondary} fontSize="10" fontFamily="monospace">
            OLYMPIADES · BACCALAURÉAT · GRANDES ÉCOLES
          </text>
        </svg>
      );
    }
  }
}

export function FinaleAntiquePlate({ progress }: { progress: number }) {
  const strokeOff = 420 * (1 - Math.min(1, progress + 0.3));
  return (
    <svg viewBox="0 0 420 330" fill="none" className="h-full w-full">
      <EngravingFrame accent="#0F6A62" />
      {[75, 110, 145, 180, 215, 250].map((y) => (
        <line
          key={y}
          x1="44"
          y1={y}
          x2="376"
          y2={y}
          stroke="#8C6223"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      ))}
      <path
        d="M54 206 C112 166 154 198 200 162 C236 132 276 126 308 156 C332 178 362 172 362 152 C362 132 332 126 308 148 C286 168 258 176 238 152"
        stroke="#0F6A62"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeDasharray="420"
        strokeDashoffset={strokeOff}
      />
      <text
        x="210"
        y="294"
        textAnchor="middle"
        fill="#7A4D1F"
        fontSize="13.5"
        fontFamily="monospace"
      >
        CONSTANTINE · 2024 ⟶ ∞
      </text>
    </svg>
  );
}
