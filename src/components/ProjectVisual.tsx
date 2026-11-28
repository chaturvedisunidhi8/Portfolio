import type { ProjectVisualKind } from '../types';

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  className?: string;
}

/* ── Illustration palette — reads the theme tokens, so it follows light/dark ── */
const PAPER_A = 'rgb(var(--paper-0))';
const PAPER_B = 'rgb(var(--paper-100))';
const GRID = 'rgb(var(--ink-900) / 0.05)';
const INK_LINE = 'rgb(var(--ink-900) / 0.18)';
const INK_SOFT = 'rgb(var(--ink-900) / 0.10)';
const INK_FAINT = 'rgb(var(--ink-900) / 0.06)';
const ACCENT = 'rgb(var(--pine-500))';
const ACCENT_FILL = 'rgb(var(--pine-500) / 0.08)';
const ACCENT_LINE = 'rgb(var(--pine-500) / 0.55)';
const ACCENT_SOFT = 'rgb(var(--pine-500) / 0.35)';

const LABELS: Record<ProjectVisualKind, string> = {
  floorplan: 'Abstract illustration of AI-generated architectural floor planning',
  vehicle: 'Abstract illustration of AI vehicle inspection and defect detection',
  hospital: 'Abstract illustration of an NLP chatbot with database-backed responses',
  rag: 'Abstract illustration of a RAG pipeline summarizing content with an LLM',
};

function Grid() {
  const vertical = Array.from({ length: 15 }, (_, i) => 40 * (i + 1));
  const horizontal = Array.from({ length: 8 }, (_, i) => 40 * (i + 1));
  return (
    <g stroke={GRID} strokeWidth="1">
      {vertical.map((x) => (
        <line key={`v${x}`} x1={x} y1="0" x2={x} y2="360" />
      ))}
      {horizontal.map((y) => (
        <line key={`h${y}`} x1="0" y1={y} x2="640" y2={y} />
      ))}
    </g>
  );
}

function SceneLabel({ text }: { text: string }) {
  return (
    <text x="24" y="34" className="fill-pine-600 font-sans font-medium" fontSize="14" letterSpacing="0.75">
      {text}
    </text>
  );
}

function FooterNote({ children }: { children: string }) {
  return (
    <text
      x="24"
      y="336"
      className="fill-ink-400 font-sans font-medium"
      fontSize="14"
      letterSpacing="0.75"
    >
      {children}
    </text>
  );
}

function Floorplan() {
  const rooms: { x: number; y: number; w: number; h: number; label: string }[] = [
    { x: 70, y: 50, w: 240, h: 150, label: 'LIVING' },
    { x: 320, y: 50, w: 150, h: 150, label: 'BEDROOM' },
    { x: 480, y: 50, w: 90, h: 90, label: 'KITCHEN' },
    { x: 480, y: 150, w: 90, h: 110, label: 'BATH' },
    { x: 70, y: 210, w: 400, h: 100, label: 'HALL' },
  ];

  return (
    <>
      <rect width="640" height="360" fill="url(#fp-bg)" />
      <Grid />
      <rect
        x="60"
        y="40"
        width="520"
        height="280"
        fill="none"
        stroke={ACCENT}
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeDasharray="10 8"
      />
      {rooms.map((r) => (
        <g key={r.label}>
          <rect
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            fill={ACCENT_FILL}
            stroke={ACCENT_SOFT}
          />
          <text
            x={r.x + 14}
            y={r.y + 26}
            className="fill-ink-400 font-sans font-medium"
            fontSize="14"
            letterSpacing="0.75"
          >
            {r.label}
          </text>
        </g>
      ))}
      <path
        d="M60 62 V40 H82 M558 40 H580 V62 M580 298 V320 H558 M82 320 H60 V298"
        fill="none"
        stroke={ACCENT}
        strokeWidth="2.5"
      />
      <SceneLabel text="ARCHITECT AI · LAYOUT GENERATION" />
      <text
        x="320"
        y="348"
        textAnchor="middle"
        className="fill-ink-400 font-sans font-medium"
        fontSize="14"
        letterSpacing="0.75"
      >
        PLOT · ROOMS · CONSTRAINTS
      </text>
    </>
  );
}

function Vehicle() {
  return (
    <>
      <rect width="640" height="360" fill="url(#veh-bg)" />
      <Grid />
      <line x1="80" y1="288" x2="560" y2="288" stroke={INK_LINE} strokeWidth="1.5" />

      <path
        d="M132 250 L146 214 Q151 202 165 199 L226 192 L266 152 Q275 143 288 143 L372 143 Q385 143 394 152 L430 192 L486 199 Q500 202 505 214 L518 250 Q521 260 511 260 L139 260 Q129 260 132 250 Z"
        fill={ACCENT_FILL}
        stroke={ACCENT}
        strokeOpacity="0.75"
        strokeWidth="2"
      />
      <path
        d="M274 157 H358 L388 191 H274 Z"
        fill={INK_FAINT}
        stroke={INK_LINE}
      />
      <line
        x1="236"
        y1="191"
        x2="272"
        y2="157"
        stroke={ACCENT_SOFT}
        strokeWidth="1.5"
      />

      <circle cx="200" cy="258" r="30" fill={PAPER_A} stroke={ACCENT} strokeOpacity="0.75" strokeWidth="2" />
      <circle cx="200" cy="258" r="12" fill="none" stroke={INK_LINE} strokeWidth="2" />
      <circle cx="448" cy="258" r="30" fill={PAPER_A} stroke={ACCENT} strokeOpacity="0.75" strokeWidth="2" />
      <circle cx="448" cy="258" r="12" fill="none" stroke={INK_LINE} strokeWidth="2" />

      {/* Detection boxes with corner brackets */}
      <g fill="none">
        <rect x="150" y="172" width="130" height="120" stroke={INK_LINE} strokeDasharray="7 7" />
        <path
          d="M150 192 V172 H170 M260 172 H280 V192 M280 272 V292 H260 M170 292 H150 V272"
          stroke="rgb(var(--ink-900) / 0.5)"
          strokeWidth="2.5"
        />
        <rect x="410" y="190" width="120" height="100" stroke={ACCENT_LINE} strokeDasharray="7 7" />
        <path
          d="M410 210 V190 H430 M510 190 H530 V210 M530 270 V290 H510 M430 290 H410 V270"
          stroke={ACCENT}
          strokeWidth="2.5"
        />
      </g>

      <SceneLabel text="VEHICLE FITNESS AI · INSPECTION" />

      <g>
        <rect x="470" y="316" width="140" height="6" rx="3" fill="rgb(var(--ink-900) / 0.12)" />
        <rect x="470" y="316" width="104" height="6" rx="3" fill={ACCENT} />
        <rect x="470" y="330" width="140" height="6" rx="3" fill="rgb(var(--ink-900) / 0.12)" />
        <rect x="470" y="330" width="76" height="6" rx="3" fill="rgb(var(--ink-900) / 0.4)" />
      </g>
      <FooterNote>SIMILARITY · DEFECT DETECTION · FITNESS</FooterNote>
    </>
  );
}

function Hospital() {
  return (
    <>
      <rect width="640" height="360" fill="url(#hosp-bg)" />
      <Grid />

      {/* Connectors */}
      <g
        stroke={ACCENT_LINE}
        strokeWidth="1.6"
        strokeDasharray="5 9"
        fill="none"
      >
        <path d="M268 94 L286 58" />
        <path d="M330 76 L330 120" />
        <path d="M330 156 L330 214" />
        <path d="M214 208 L282 142" />
        <path d="M386 142 L424 194" />
      </g>

      {/* User bubbles */}
      <rect x="44" y="56" width="224" height="76" rx="14" fill={INK_FAINT} stroke={INK_SOFT} />
      <rect x="64" y="80" width="150" height="8" rx="4" fill="rgb(var(--ink-900) / 0.22)" />
      <rect x="64" y="98" width="110" height="8" rx="4" fill="rgb(var(--ink-900) / 0.14)" />

      <rect x="44" y="180" width="170" height="56" rx="14" fill={INK_FAINT} stroke={INK_SOFT} />
      <rect x="64" y="200" width="118" height="8" rx="4" fill="rgb(var(--ink-900) / 0.2)" />

      {/* Bot bubble */}
      <rect x="424" y="160" width="184" height="90" rx="14" fill={ACCENT_FILL} stroke={ACCENT_LINE} />
      <rect x="444" y="186" width="130" height="8" rx="4" fill={ACCENT} opacity="0.7" />
      <rect x="444" y="204" width="96" height="8" rx="4" fill={ACCENT} opacity="0.45" />
      <rect x="444" y="222" width="112" height="8" rx="4" fill={ACCENT} opacity="0.3" />

      {/* Pipeline strip */}
      <rect x="286" y="40" width="88" height="36" rx="18" fill="rgb(var(--ink-900) / 0.05)" stroke={INK_LINE} />
      <text x="330" y="63" textAnchor="middle" className="fill-ink-700 font-sans font-medium" fontSize="14" letterSpacing="0.75">
        INTENT
      </text>

      <rect x="286" y="120" width="88" height="36" rx="18" fill={ACCENT_FILL} stroke={ACCENT_LINE} />
      <text x="330" y="143" textAnchor="middle" className="fill-pine-600 font-sans font-medium" fontSize="14" letterSpacing="0.75">
        LLM
      </text>

      <ellipse cx="330" cy="214" rx="48" ry="13" fill="rgb(var(--ink-900) / 0.14)" stroke="rgb(var(--ink-900) / 0.35)" />
      <path
        d="M282 214 V262 A48 13 0 0 0 378 262 V214"
        fill="rgb(var(--ink-900) / 0.05)"
        stroke="rgb(var(--ink-900) / 0.35)"
      />
      <ellipse cx="330" cy="214" rx="48" ry="13" fill="rgb(var(--ink-900) / 0.1)" stroke="rgb(var(--ink-900) / 0.35)" />
      <text x="330" y="296" textAnchor="middle" className="fill-ink-400 font-sans font-medium" fontSize="14" letterSpacing="0.75">
        DATABASE
      </text>

      <SceneLabel text="HOSPITAL AI CHATBOT" />
    </>
  );
}

function Rag() {
  const dots = [
    [352, 132], [372, 132], [392, 132],
    [352, 156], [372, 156], [392, 156],
    [352, 180], [372, 180], [392, 180],
    [352, 204], [372, 204], [392, 204],
  ];
  const arrows = [
    { x1: 196, y1: 155, x2: 232, y2: 155 },
    { x1: 312, y1: 155, x2: 342, y2: 155 },
    { x1: 410, y1: 155, x2: 448, y2: 155 },
    { x1: 552, y1: 155, x2: 584, y2: 155 },
  ];

  return (
    <>
      <rect width="640" height="360" fill="url(#rag-bg)" />
      <Grid />

      {/* Source document */}
      <rect x="54" y="70" width="130" height="170" rx="10" fill={INK_FAINT} stroke={INK_SOFT} />
      {[96, 118, 140, 162, 184, 206].map((y, i) => (
        <rect
          key={y}
          x="72"
          y={y}
          width={i % 2 === 0 ? 94 : 70}
          height="8"
          rx="4"
          fill="rgb(var(--ink-900) / 0.16)"
        />
      ))}
      <text x="119" y="262" textAnchor="middle" className="fill-ink-400 font-sans font-medium" fontSize="14" letterSpacing="0.75">
        WEB / YOUTUBE
      </text>

      {/* Chunks */}
      {[{ y: 90 }, { y: 136 }, { y: 182 }].map((c) => (
        <g key={c.y}>
          <rect x="240" y={c.y} width="64" height="38" rx="6" fill={ACCENT_FILL} stroke={ACCENT_LINE} />
          <rect x="250" y={c.y + 10} width="44" height="5" rx="2.5" fill={ACCENT_SOFT} />
          <rect x="250" y={c.y + 22} width="30" height="5" rx="2.5" fill={ACCENT_FILL} />
        </g>
      ))}
      <text x="272" y="252" textAnchor="middle" className="fill-ink-400 font-sans font-medium" fontSize="14" letterSpacing="0.75">
        CHUNKS
      </text>

      {/* Embeddings */}
      {dots.map(([cx, cy], i) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="4"
          fill={i % 3 === 0 ? 'rgb(var(--ink-900) / 0.45)' : ACCENT}
          opacity="0.9"
        />
      ))}
      <text x="372" y="240" textAnchor="middle" className="fill-ink-400 font-sans font-medium" fontSize="14" letterSpacing="0.75">
        EMBEDDINGS
      </text>

      {/* Vector store */}
      <ellipse cx="500" cy="142" rx="44" ry="12" fill="rgb(var(--ink-900) / 0.14)" stroke="rgb(var(--ink-900) / 0.35)" />
      <path
        d="M456 142 V198 A44 12 0 0 0 544 198 V142"
        fill="rgb(var(--ink-900) / 0.05)"
        stroke="rgb(var(--ink-900) / 0.35)"
      />
      <ellipse cx="500" cy="142" rx="44" ry="12" fill="rgb(var(--ink-900) / 0.1)" stroke="rgb(var(--ink-900) / 0.35)" />
      <text x="500" y="236" textAnchor="middle" className="fill-ink-400 font-sans font-medium" fontSize="14" letterSpacing="0.75">
        VECTOR STORE
      </text>

      {/* Output sparkle */}
      <circle cx="604" cy="155" r="26" fill={ACCENT_FILL} />
      <path
        d="M604 134 l6 15 15 6 -15 6 -6 15 -6 -15 -15 -6 15 -6 z"
        fill={ACCENT}
      />
      <text x="604" y="236" textAnchor="middle" className="fill-ink-400 font-sans font-medium" fontSize="14" letterSpacing="0.75">
        SUMMARY
      </text>

      {/* Flow arrows */}
      {arrows.map((a) => (
        <g key={`${a.x1}`} stroke={ACCENT} strokeOpacity="0.75" strokeWidth="1.6" strokeDasharray="5 7">
          <line x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} />
        </g>
      ))}
      {arrows.map((a) => (
        <polygon
          key={`h${a.x1}`}
          points={`${a.x2},155 ${a.x2 - 8},150 ${a.x2 - 8},160`}
          fill={ACCENT}
          opacity="0.85"
        />
      ))}

      <SceneLabel text="RAG PIPELINE · SUMMARIZE & GENERATE" />
    </>
  );
}

/** Custom illustration per featured project (inline SVG — no image payload). */
export default function ProjectVisual({ kind, className = '' }: ProjectVisualProps) {
  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-label={LABELS[kind]}
      preserveAspectRatio="xMidYMid meet"
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id="fp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PAPER_A} />
          <stop offset="1" stopColor={PAPER_B} />
        </linearGradient>
        <linearGradient id="veh-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PAPER_A} />
          <stop offset="1" stopColor={PAPER_B} />
        </linearGradient>
        <linearGradient id="hosp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PAPER_A} />
          <stop offset="1" stopColor={PAPER_A} />
        </linearGradient>
        <linearGradient id="rag-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PAPER_A} />
          <stop offset="1" stopColor={PAPER_B} />
        </linearGradient>
      </defs>

      {kind === 'floorplan' ? <Floorplan /> : null}
      {kind === 'vehicle' ? <Vehicle /> : null}
      {kind === 'hospital' ? <Hospital /> : null}
      {kind === 'rag' ? <Rag /> : null}
    </svg>
  );
}
