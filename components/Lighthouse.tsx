/**
 * Custom-drawn lighthouse with an animated beam glow.
 * Pure SVG, no external assets, no licensing concerns.
 */
export default function Lighthouse({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      {/* Beam halo behind tower */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[140%] aspect-square beam-glow animate-beamPulse pointer-events-none" />

      <svg
        viewBox="0 0 220 460"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
      >
        {/* gradients */}
        <defs>
          <linearGradient id="towerWhite" x1="0" x2="1">
            <stop offset="0" stopColor="#f1ebd9" />
            <stop offset="1" stopColor="#b8a878" />
          </linearGradient>
          <linearGradient id="towerNavy" x1="0" x2="1">
            <stop offset="0" stopColor="#0f1d34" />
            <stop offset="1" stopColor="#050b18" />
          </linearGradient>
          <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff8e1" stopOpacity="1" />
            <stop offset="0.6" stopColor="#f5b84d" stopOpacity="0.9" />
            <stop offset="1" stopColor="#f5b84d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rockGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#0f1d34" />
            <stop offset="1" stopColor="#050b18" />
          </linearGradient>
        </defs>

        {/* Antenna / spire */}
        <line x1="110" y1="20" x2="110" y2="60" stroke="#d97706" strokeWidth="2" />
        <circle cx="110" cy="18" r="3" fill="#f5b84d" />

        {/* Top cap (cupola) */}
        <path d="M 78 90 L 110 60 L 142 90 Z" fill="url(#towerNavy)" />
        <rect x="76" y="88" width="68" height="6" fill="#f1ebd9" />

        {/* Lamp room */}
        <rect x="82" y="94" width="56" height="40" fill="url(#towerNavy)" />
        {/* Lamp glow inside */}
        <circle cx="110" cy="114" r="14" fill="url(#lampGlow)" className="animate-glint" />
        {/* Lamp window frame */}
        <rect x="98" y="100" width="24" height="28" fill="none" stroke="#f5b84d" strokeWidth="1.5" />
        <line x1="110" y1="100" x2="110" y2="128" stroke="#f5b84d" strokeWidth="1" />
        <line x1="98" y1="114" x2="122" y2="114" stroke="#f5b84d" strokeWidth="1" />

        {/* Walkway under lamp */}
        <rect x="74" y="134" width="72" height="6" fill="#f1ebd9" />
        <rect x="76" y="140" width="68" height="4" fill="url(#towerNavy)" />

        {/* Tower body, alternating bands */}
        {/* white 1 */}
        <rect x="80" y="146" width="60" height="46" fill="url(#towerWhite)" />
        {/* navy 1 */}
        <path d="M 80 192 L 140 192 L 142 240 L 78 240 Z" fill="url(#towerNavy)" />
        {/* small porthole */}
        <circle cx="110" cy="216" r="3.2" fill="#f5b84d" opacity="0.85" />
        {/* white 2 */}
        <path d="M 78 240 L 142 240 L 144 290 L 76 290 Z" fill="url(#towerWhite)" />
        {/* numeral */}
        <text
          x="110"
          y="272"
          textAnchor="middle"
          fontFamily="serif"
          fontStyle="italic"
          fontSize="22"
          fill="#0f1d34"
        >
          0
        </text>
        {/* navy 2 */}
        <path d="M 76 290 L 144 290 L 147 348 L 73 348 Z" fill="url(#towerNavy)" />
        {/* white 3 */}
        <path d="M 73 348 L 147 348 L 150 404 L 70 404 Z" fill="url(#towerWhite)" />
        {/* door */}
        <path d="M 102 380 Q 102 368 110 368 Q 118 368 118 380 L 118 404 L 102 404 Z" fill="url(#towerNavy)" />

        {/* Base / plinth */}
        <rect x="58" y="404" width="104" height="14" fill="url(#towerNavy)" />
        <rect x="46" y="418" width="128" height="10" fill="#0a1628" />

        {/* Rocks */}
        <path
          d="M 0 460 Q 30 432 60 438 Q 90 425 110 432 Q 130 425 160 438 Q 190 432 220 460 Z"
          fill="url(#rockGrad)"
        />
      </svg>
    </div>
  );
}
