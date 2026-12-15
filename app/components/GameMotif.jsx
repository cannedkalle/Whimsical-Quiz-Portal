import "./game-motif.css";

/* Per-game worlds (identity phase 3, 2026-12-14): one motif band per
 * game screen, drawn from the game's own mechanic in its accent at
 * texture strength on its soft tint. The band sits below PortalNav
 * and above the game's own chrome — one motif, one home (not on the
 * home cards, which already carry the per-game SVGs). Shapes are the
 * approved design-package mockups; Tango's fan got its proper pivot
 * and Spin Draw's ticks became a complete small disc at build, per
 * the package's refinement note. Decoration only: aria-hidden, no
 * text, nothing animated. The accent/band tokens (--game-accent,
 * --game-band) live in game-motif.css, keyed on each game's root
 * class so the whole screen can use them (design item B7). */

const MOTIFS = {
  "wild-guess": (
    <svg viewBox="0 0 360 72" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 18 }, (_, i) => (
          <line key={i} x1={14 + i * 19} y1="52" x2={14 + i * 19} y2={i % 4 === 0 ? 22 : i % 2 === 0 ? 34 : 43} />
        ))}
      </g>
      <line x1="4" y1="54" x2="356" y2="54" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="286" cy="18" r="9" fill="currentColor" />
    </svg>
  ),
  "before-the-bulb": (
    <svg viewBox="0 0 360 72" aria-hidden="true">
      <line x1="10" y1="40" x2="350" y2="40" stroke="currentColor" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" opacity="0.65" />
      <circle cx="96" cy="40" r="11" fill="currentColor" opacity="0.8" />
      <circle cx="252" cy="40" r="11" fill="none" stroke="currentColor" strokeWidth="4" opacity="0.8" />
      <path d="M96 40h156" stroke="currentColor" strokeWidth="3" opacity="0.35" />
    </svg>
  ),
  "twin-terms": (
    <svg viewBox="0 0 360 72" aria-hidden="true">
      {[58, 178, 298].map((cx, i) => (
        <g key={i} opacity="0.75">
          <rect x={cx - 34} y="31" width="68" height="10" rx="5" fill="currentColor" />
          <circle cx={cx - 34} cy="36" r="15" fill="currentColor" />
          <circle cx={cx + 34} cy="36" r="15" fill="currentColor" />
        </g>
      ))}
    </svg>
  ),
  "animal-outsider": (
    <svg viewBox="0 0 360 72" aria-hidden="true">
      {[
        { x: 52, y: 44, r: -18 },
        { x: 128, y: 26, r: 12 },
        { x: 204, y: 46, r: -14 },
        { x: 282, y: 27, r: 16 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`} fill="currentColor" opacity="0.4">
          <ellipse cx="0" cy="6" rx="10" ry="8" />
          <ellipse cx="-11" cy="-5" rx="4" ry="5.5" />
          <ellipse cx="-4" cy="-9" rx="4" ry="5.5" />
          <ellipse cx="4" cy="-9" rx="4" ry="5.5" />
          <ellipse cx="11" cy="-5" rx="4" ry="5.5" />
        </g>
      ))}
    </svg>
  ),
  "name-quest": (
    <svg viewBox="0 0 360 72" aria-hidden="true">
      {[70, 182, 294].map((cx, i) => (
        <g key={i} transform={`rotate(${i % 2 ? 5 : -5} ${cx} 36)`} opacity="0.7">
          <rect x={cx - 40} y="18" width="80" height="36" rx="9" fill="none" stroke="currentColor" strokeWidth="3.5" />
          <circle cx={cx - 26} cy="36" r="5" fill="currentColor" />
          <line x1={cx - 12} y1="30" x2={cx + 24} y2="30" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={cx - 12} y1="42" x2={cx + 12} y2="42" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  ),
  /* Refinement: the three cards share one pivot below the fan, like a
   * hand of cards — narrow cards, wide spread, so the three tops stay
   * distinct. The mockup rotated each card around its own centre and
   * read as blobs; a first build at ±17° merged into one trapezoid. */
  "tango-cards": (
    <svg viewBox="0 0 360 72" aria-hidden="true">
      {[60, 180, 300].map((cx, i) => (
        <g key={i} transform={`translate(${cx} 6)`}>
          <rect x="-13" y="2" width="26" height="42" rx="5" transform="rotate(-24 0 64)" fill="currentColor" opacity="0.45" />
          <rect x="-13" y="2" width="26" height="42" rx="5" transform="rotate(24 0 64)" fill="currentColor" opacity="0.65" />
          <rect x="-13" y="2" width="26" height="42" rx="5" fill="currentColor" opacity="0.85" />
        </g>
      ))}
    </svg>
  ),
  "marble-battles": (
    <svg viewBox="0 0 360 72" aria-hidden="true">
      <g fill="currentColor" opacity="0.28">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={14 + i * 29} y="14" width="22" height="22" rx="5" />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={14 + i * 29} y="40" width="22" height="22" rx="5" />
        ))}
      </g>
      <circle cx="218" cy="25" r="10" fill="currentColor" opacity="0.85" />
      <circle cx="215" cy="22" r="3.5" fill="var(--pf-blue-soft)" />
    </svg>
  ),
  /* Refinement: a complete small disc like the game's own — rim ticks
   * pointing inward and the marker triangle at the top — instead of
   * the mockup's half-arc (read as a sunrise) or outward ticks (read
   * as a sun). */
  "spin-draw": (
    <svg viewBox="0 0 360 72" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.45">
        <line x1="24" y1="38" x2="96" y2="38" />
        <line x1="264" y1="38" x2="336" y2="38" />
      </g>
      <circle cx="180" cy="38" r="23" fill="none" stroke="currentColor" strokeWidth="3.5" opacity="0.85" />
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          const inner = i % 3 === 0 ? 16 : 19;
          return (
            <line
              key={i}
              x1={180 + Math.cos(a) * inner}
              y1={38 + Math.sin(a) * inner}
              x2={180 + Math.cos(a) * 22}
              y2={38 + Math.sin(a) * 22}
            />
          );
        })}
      </g>
      <circle cx="180" cy="38" r="4.5" fill="currentColor" />
      <path d="M172 3 L188 3 L180 13 Z" fill="currentColor" />
    </svg>
  ),
};

export default function GameMotif({ game }) {
  const art = MOTIFS[game];
  if (!art) return null;
  /* The motif tiles across the band at its true proportions (the
   * mockup's 360x72 geometry) instead of stretching to the band's
   * width — a stretched disc reads as a sunrise, a stretched fan as
   * blobs. Copies overflow the band's edges and are clipped. */
  return (
    <div className={`game-motif game-motif--${game}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="game-motif-tile">{art}</span>
      ))}
    </div>
  );
}
