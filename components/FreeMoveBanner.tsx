/**
 * Free-move banner.
 *
 * Per brief: "It should have a banner offering a free move within a 50 miles
 * radius. (Not in their face)"
 *
 * So this is intentionally low-key, a slim, single-line strip with a small
 * truck mark and quiet copy.  It sits mid-page, not at the top, and uses
 * sand/ink colors instead of the loud beam-300 accent.
 */
export default function FreeMoveBanner() {
  return (
    <section
      aria-label="Included with the cash path"
      className="my-20 md:my-28"
    >
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-5 md:gap-8 border border-sand-50/10 bg-ink-800/30 backdrop-blur rounded-sm px-6 py-5 md:px-8 md:py-6">
          <TruckMark />
          <div className="flex-1">
            <div className="eyebrow mb-1">Quietly Included</div>
            <p className="text-sand-100/85 leading-relaxed">
              Free local move within{" "}
              <span className="font-display italic text-beam-200">
                50 miles
              </span>{" "}
              when you take the cash path. We&apos;ll cover the truck, the
              labor, and the day-of logistics, moving boxes are on us.
            </p>
          </div>
          <div className="font-mono text-[10px] tracking-widest2 uppercase text-sand-300/60 md:text-right">
            No fine print
            <br />
            No upsell
          </div>
        </div>
      </div>
    </section>
  );
}

function TruckMark() {
  return (
    <svg
      viewBox="0 0 64 40"
      className="w-14 h-9 text-beam-300/80 shrink-0"
      aria-hidden="true"
    >
      {/* Box */}
      <rect x="2" y="6" width="34" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {/* Cab */}
      <path
        d="M 36 12 L 50 12 L 56 20 L 56 28 L 36 28 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      {/* Window */}
      <line x1="40" y1="14" x2="48" y2="14" stroke="currentColor" strokeWidth="1" />
      <line x1="48" y1="14" x2="52" y2="20" stroke="currentColor" strokeWidth="1" />
      {/* Wheels */}
      <circle cx="14" cy="32" r="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="46" cy="32" r="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {/* Ground line */}
      <line x1="0" y1="36" x2="64" y2="36" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}
