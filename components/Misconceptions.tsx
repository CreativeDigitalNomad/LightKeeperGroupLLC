/**
 * "Common struggles & misconceptions": informational copy.
 * Each card states a myth and the reality, with no nudging toward either path.
 */

const ITEMS = [
  {
    myth: "Cash offers always lowball you.",
    truth:
      "Reputable cash buyers price against current comps and a known repair budget. The discount you accept is in exchange for speed, certainty, and zero out-of-pocket prep, not because the buyer is squeezing you. The right question isn't 'is this less than retail' (it usually is), it's 'is the gap worth what I save in time, repairs, and risk.'",
  },
  {
    myth: "Listing is always the smarter financial play.",
    truth:
      "Listing typically nets the highest gross sale price. Net is a different number. By the time you account for prep costs, agent commissions, holding costs, two months of mortgage and utilities, and the deals that fall through after option period, the spread can be smaller than it looks. Run both numbers before assuming.",
  },
  {
    myth: "You have to fix it up before you sell.",
    truth:
      "Only on the listing path, and only the repairs that actually move the needle. The cash path takes properties in any condition, broken HVAC, foundation issues, hoarder situations, fire damage. If you're listing, a good agent will tell you which $2,000 fixes return $6,000 and which $10,000 renovations return $9,500.",
  },
  {
    myth: "All agents are basically the same.",
    truth:
      "Performance varies widely by zip and price band. Closing speed, sale-to-list ratio, and fall-through rates differ enough that the same house with two different agents can produce results that are tens of thousands of dollars apart. Matching matters more than most sellers expect.",
  },
  {
    myth: "Cash buyers tie you up forever before closing.",
    truth:
      "A real cash offer has a short option period (typically 5\u20137 days), no financing contingency, and a hard close date you choose. If a 'cash' buyer needs 45 days and a financing addendum, that's not a cash offer; it's a hard-money flip in a costume.",
  },
  {
    myth: "I'll know which path is right just by looking at price.",
    truth:
      "Price is one input. Timeline, condition, your tolerance for showings, whether you've already bought your next place, capital gains exposure, and how exposed you are to a deal falling through all matter. We walk through every variable before recommending anything.",
  },
];

export default function Misconceptions() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8">
        <header className="max-w-3xl">
          <div className="eyebrow">The Fog Itself</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-sand-50 leading-[1.05]">
            What people get wrong{" "}
            <span className="italic text-beam-200">about selling</span>
          </h2>
          <p className="mt-5 text-sand-100/75 leading-relaxed text-lg">
            Most sellers we meet have already been sold a story, by a flipper
            ad, by a cousin&apos;s agent, by a YouTube video. Some of it is
            true. A lot of it is half-true. Here&apos;s the part that matters.
          </p>
        </header>

        <ul className="mt-14 grid gap-px bg-sand-50/10 md:grid-cols-2 border border-sand-50/10">
          {ITEMS.map((item, i) => (
            <li
              key={item.myth}
              className="group bg-ink-900 p-7 md:p-9 hover:bg-ink-800/70 transition-colors"
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-mono text-[11px] tracking-widest2 text-beam-300/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] tracking-widest2 uppercase text-sand-300/60">
                  Myth
                </span>
              </div>
              <h3 className="font-display text-2xl text-sand-50 leading-snug">
                &ldquo;{item.myth}&rdquo;
              </h3>
              <div className="mt-5 mb-3 font-mono text-[10px] tracking-widest2 uppercase text-beam-300/80">
                The reality
              </div>
              <p className="text-sand-100/80 leading-relaxed">{item.truth}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
