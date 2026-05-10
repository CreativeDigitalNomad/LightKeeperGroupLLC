import Link from "next/link";
import AddressForm from "@/components/AddressForm";

export const metadata = {
  title: "Cash Offer: How It Works | Lightkeeper",
  description:
    "Detailed walk-through of the cash-offer path: how the offer is calculated, what to expect at each step, and what's actually included.",
};

export default function CashOfferPage() {
  return (
    <>
      <section className="bg-ink-grad pt-16 md:pt-24 pb-12 border-b border-sand-50/10">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <div className="eyebrow">Path 01 · Cash Offer</div>
            <h1 className="mt-4 font-display text-5xl md:text-7xl text-sand-50 leading-[0.98]">
              Sell as-is.{" "}
              <span className="italic text-beam-300">Pick the close date.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sand-100/80 text-lg leading-relaxed">
              The cash path is a straight line. Here&apos;s exactly how it
              works.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AddressForm variant="compact" />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            From address to keys: the timeline
          </h2>

          <ol className="mt-14 space-y-px bg-sand-50/10 border border-sand-50/10 rounded-sm overflow-hidden">
            {TIMELINE.map((t, i) => (
              <li key={t.label} className="bg-ink-900 p-7 md:p-9 grid md:grid-cols-12 gap-5 md:gap-8">
                <div className="md:col-span-2">
                  <div className="font-mono text-[11px] tracking-widest2 uppercase text-beam-300/90">
                    Day {t.day}
                  </div>
                </div>
                <div className="md:col-span-3">
                  <h3 className="font-display text-2xl text-sand-50">{t.label}</h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-sand-100/80 leading-relaxed">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How offer is calculated */}
      <section className="py-20 md:py-28 border-y border-sand-50/10 bg-ink-900/40">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8">
          <div className="eyebrow">No Black Box</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            How the cash offer is actually calculated
          </h2>
          <p className="mt-5 max-w-2xl text-sand-100/75 leading-relaxed">
            Every cash-buyer in our network uses some version of the same
            equation. We&apos;ll show you ours so there are no surprises.
          </p>

          <div className="mt-12 max-w-3xl border border-beam-300/30 rounded-sm p-7 md:p-10 bg-ink-800/40 font-mono">
            <div className="text-[10px] tracking-widest2 uppercase text-beam-300/85 mb-4">
              The formula
            </div>
            <div className="text-sand-50 text-lg leading-loose">
              Cash Offer ={" "}
              <span className="text-beam-200">After-Repair Value</span>
              <span className="text-sand-300/60"> × </span>
              <span className="text-beam-200">Buyer Margin</span>
              <span className="text-sand-300/60"> − </span>
              <span className="text-beam-200">Repair Estimate</span>
              <span className="text-sand-300/60"> − </span>
              <span className="text-beam-200">Holding & Closing</span>
            </div>
          </div>

          <dl className="mt-10 grid gap-8 md:grid-cols-2">
            <Term
              label="After-Repair Value (ARV)"
              body="What the home would sell for fully repaired and listed on MLS today. Pulled from current comps in your specific zip, typically the most recent 6 sales within a half-mile."
            />
            <Term
              label="Buyer Margin"
              body="The investor's required spread to make the math work, usually 78–85% of ARV depending on the buyer, the zip, and current rate environment. Tighter (better for you) in hot markets."
            />
            <Term
              label="Repair Estimate"
              body="A line-item budget for everything between current condition and ARV condition. Reviewed during the option period, adjusts up or down based on the inspection, not buyer convenience."
            />
            <Term
              label="Holding & Closing"
              body="The buyer's cost of carry while they own and resell the home, taxes, insurance, utilities, financing costs, eventual resale commissions. Their cost, not yours."
            />
          </dl>
        </div>
      </section>

      {/* Whats included */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            What&apos;s actually included
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-px bg-sand-50/10 border border-sand-50/10 rounded-sm overflow-hidden">
            {INCLUDED.map((it) => (
              <div key={it.label} className="bg-ink-900 p-7 md:p-9">
                <div className="text-beam-300/90 mb-4">{it.icon}</div>
                <h3 className="font-display text-xl text-sand-50">{it.label}</h3>
                <p className="mt-2 text-sand-100/75 text-[15px] leading-relaxed">
                  {it.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="eyebrow">Curious What Yours Looks Like</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-sand-50">
            Get an offer in{" "}
            <span className="italic text-beam-200">under 24 hours.</span>
          </h2>
          <p className="mt-5 text-sand-100/75 leading-relaxed">
            No obligation, no pressure. If the number doesn&apos;t work for you,
            we&apos;ll walk you through the listing path instead, same call,
            same person.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link href="/find-my-path" className="btn-primary">
              Get My Offer →
            </Link>
            <Link href="/mls" className="btn-ghost">
              Compare With Listing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const TIMELINE = [
  {
    day: "0",
    label: "Address submitted",
    body: "You drop your address; we pull comps, condition flags, equity estimates, and tax records. No data leaves our system. You haven't talked to anyone yet.",
  },
  {
    day: "0–1",
    label: "Pre-offer call",
    body: "15-minute call to confirm condition, timeline, and any specifics, known foundation issues, recent permits, occupancy. We're not trying to talk you into anything; we're making sure the offer is real.",
  },
  {
    day: "1–2",
    label: "Written cash offer",
    body: "Firm, written offer in your inbox within 24 hours of the call. No 'up to' ranges. One number, one close date, one set of terms.",
  },
  {
    day: "2–9",
    label: "Option period & inspection",
    body: "5–7 day option period. Buyer inspects. Either side can walk for any reason. If repairs surface that change the math, we negotiate, or you walk with no obligation.",
  },
  {
    day: "14–30",
    label: "Close",
    body: "Title work wraps. You sign at the title company (or remotely if you're out of state). Funds wire same day or next morning. Free local move scheduled.",
  },
];

const INCLUDED = [
  {
    label: "Free local move (50 mi)",
    body: "Truck, labor, day-of logistics. We coordinate with a local moving partner and pay the bill. You pack; we move.",
    icon: <TruckSm />,
  },
  {
    label: "We pay closing costs",
    body: "Title fees, transfer taxes, recording, settlement, all on us. The number you see is the number that hits your account.",
    icon: <ClockSm />,
  },
  {
    label: "No-pressure consultation",
    body: "If the cash number doesn't work for you, we'll walk you through the MLS path on the same call. Same person, no handoff.",
    icon: <ChatSm />,
  },
];

function Term({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <dt className="font-display text-xl text-sand-50">{label}</dt>
      <dd className="mt-2 text-sand-100/75 leading-relaxed">{body}</dd>
    </div>
  );
}

function TruckSm() {
  return (
    <svg viewBox="0 0 48 32" className="w-10 h-7">
      <rect x="2" y="6" width="26" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M 28 10 L 38 10 L 42 16 L 42 22 L 28 22 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="11" cy="25" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="35" cy="25" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
function ClockSm() {
  return (
    <svg viewBox="0 0 32 32" className="w-9 h-9">
      <circle cx="16" cy="17" r="11" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <line x1="16" y1="17" x2="16" y2="10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="16" y1="17" x2="22" y2="17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
function ChatSm() {
  return (
    <svg viewBox="0 0 36 32" className="w-9 h-9">
      <path d="M 4 6 L 32 6 L 32 22 L 14 22 L 8 28 L 8 22 L 4 22 Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
