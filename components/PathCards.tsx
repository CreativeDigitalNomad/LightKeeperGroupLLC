/**
 * Two-path comparison.  Presented neutrally: no "RECOMMENDED" badge,
 * no big-vs-small treatment.  Both cards are equal in size, weight, and
 * tone.  The user decides.
 */

type PathBlock = {
  num: string;
  title: string;
  emphasis: string[];        // small uppercase tags under title
  summary: string;
  bullets: string[];
  stats: { label: string; value: string }[];
  icon: React.ReactNode;
};

const PATHS: PathBlock[] = [
  {
    num: "Path 01",
    title: "Quick Cash Sale",
    emphasis: ["Speed", "Certainty", "Zero Hassle"],
    summary:
      "No showings, no repairs, no financing contingency. You pick the closing date.",
    bullets: [
      "Typical close window 14 to 30 days",
      "Sell as-is, no repairs",
      "No showings, no open houses",
      "Free local move (within 50 miles)",
      "We pay closing costs",
    ],
    stats: [
      { label: "Stress Level", value: "Low" },
      { label: "Days to Close", value: "14–30" },
    ],
    icon: <ClockIcon />,
  },
  {
    num: "Path 02",
    title: "Full MLS Listing",
    emphasis: ["Price Maximization", "Market Exposure"],
    summary:
      "List on the MLS, professional marketing, competitive bidding.",
    bullets: [
      "Aimed at the highest probable sale price",
      "Local agents who work your specific market",
      "Photography and staging guidance",
      "MLS plus digital advertising",
      "Holding costs: utilities, maintenance, mortgage",
      "Guided from listing to keys-in-hand",
    ],
    stats: [
      { label: "Stress Level", value: "High" },
      { label: "Days to Close", value: "75+" },
    ],
    icon: <PeakIcon />,
  },
];

export default function PathCards() {
  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      {PATHS.map((p) => (
        <article
          key={p.num}
          className="bracket-frame relative rounded-sm border border-sand-50/15 bg-ink-800/40 p-7 md:p-9 transition-colors hover:border-beam-300/40"
        >
          <div className="eyebrow">{p.num}</div>

          <div className="mt-5 mb-2 text-beam-300/90">{p.icon}</div>

          <h3 className="font-display text-3xl md:text-[34px] text-sand-50">
            {p.title}
          </h3>

          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] tracking-widest2 uppercase text-sand-200/65">
            {p.emphasis.map((e, i) => (
              <span key={e} className="flex items-center gap-2">
                {i > 0 && <span className="text-beam-300/60">·</span>}
                {e}
              </span>
            ))}
          </div>

          <p className="mt-5 text-sand-100/80 leading-relaxed">{p.summary}</p>

          <ul className="mt-6 space-y-3">
            {p.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 text-[15px] text-sand-100/90"
              >
                <span className="mt-2 inline-block w-3 h-px bg-beam-300/70" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <hr className="hr-dotted my-7" />

          <div className="grid grid-cols-2 gap-6">
            {p.stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-[10px] tracking-widest2 uppercase text-sand-300/70">
                  {s.label}
                </div>
                <div className="mt-1 font-display text-2xl text-sand-50">
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
      <circle cx="24" cy="26" r="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <line x1="24" y1="26" x2="24" y2="16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="24" y1="26" x2="32" y2="26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="20" y1="8" x2="28" y2="8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function PeakIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
      <path d="M 6 38 L 24 10 L 42 38 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <line x1="14" y1="28" x2="34" y2="28" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
