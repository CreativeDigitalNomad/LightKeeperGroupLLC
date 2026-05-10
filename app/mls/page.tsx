import Link from "next/link";
import AddressForm from "@/components/AddressForm";

export const metadata = {
  title: "MLS Listing: How It Works | Lightkeeper",
  description:
    "Detailed walk-through of the MLS-listing path: how the price is set, what to expect at each stage, and what's actually involved.",
};

export default function MlsPage() {
  return (
    <>
      <section className="bg-ink-grad pt-16 md:pt-24 pb-12 border-b border-sand-50/10">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <div className="eyebrow">Path 02 · MLS Listing</div>
            <h1 className="mt-4 font-display text-5xl md:text-7xl text-sand-50 leading-[0.98]">
              List on the MLS.{" "}
              <span className="italic text-beam-300">
                Maximize the price.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-sand-100/80 text-lg leading-relaxed">
              The MLS path takes longer, but it puts your home in front of
              every buyer with financing. Here&apos;s exactly how it works.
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
            From listing to close: the timeline
          </h2>
          <p className="mt-5 max-w-2xl text-sand-100/75 leading-relaxed">
            Days-on-market vary by zip, season, and inventory levels. The
            ranges below are typical for our markets in normal conditions.
          </p>

          <ol className="mt-14 space-y-px bg-sand-50/10 border border-sand-50/10 rounded-sm overflow-hidden">
            {TIMELINE.map((t) => (
              <li
                key={t.label}
                className="bg-ink-900 p-7 md:p-9 grid md:grid-cols-12 gap-5 md:gap-8"
              >
                <div className="md:col-span-2">
                  <div className="font-mono text-[11px] tracking-widest2 uppercase text-beam-300/90">
                    Day {t.day}
                  </div>
                </div>
                <div className="md:col-span-3">
                  <h3 className="font-display text-2xl text-sand-50">
                    {t.label}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-sand-100/80 leading-relaxed">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Numbers — side-by-side */}
      <section className="py-20 md:py-28 border-y border-sand-50/10 bg-ink-900/40">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8">
          <div className="eyebrow">Worked Example</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            What the numbers actually look like
          </h2>
          <p className="mt-5 max-w-2xl text-sand-100/75 leading-relaxed">
            A hypothetical 3-bed/2-bath home in a typical mid-tier zip.
            Final numbers depend on market conditions.
          </p>

          <div className="mt-14 grid gap-px md:grid-cols-2 bg-sand-50/10 border border-sand-50/10 rounded-sm overflow-hidden">
            {/* Cash side */}
            <div className="bg-ink-900 p-8 md:p-10">
              <h3 className="font-display text-3xl text-sand-50">Cash Path</h3>
              <dl className="mt-6 space-y-3 text-[15px]">
                <Row label="Cash offer" value="$250,000" />
                <Row label="Repairs" value="-$0" />
                <Row label="Holding costs" value="-$0" />
                <Row label="Closing costs" value="-$0 (we pay)" />
                <Row label="Free local move" value="+included" />
              </dl>
              <hr className="hr-dotted mt-6" />
              <div className="mt-5 flex items-baseline justify-between">
                <span className="font-mono text-[11px] tracking-widest2 uppercase text-beam-300">
                  Net to seller, day 30
                </span>
                <span className="font-display text-3xl text-beam-200">
                  $250,000
                </span>
              </div>
            </div>

            {/* MLS side */}
            <div className="bg-ink-900 p-8 md:p-10">
              <h3 className="font-display text-3xl text-sand-50">MLS Path</h3>
              <dl className="mt-6 space-y-3 text-[15px]">
                <Row label="Listing price" value="$320,000" />
                <Row label="Sells at (avg)" value="$305,000" />
                <Row
                  label={
                    <>
                      Agent commission (6%
                      <span className="text-beam-300">*</span>)
                    </>
                  }
                  value="-$18,300"
                />
                <Row label="Title costs (1%)" value="-$3,050" />
                <Row label="Holding costs" value="-$8,500" />
              </dl>
              <hr className="hr-dotted mt-6" />
              <div className="mt-5 flex items-baseline justify-between">
                <span className="font-mono text-[11px] tracking-widest2 uppercase text-beam-300">
                  Net to seller, day ~95
                </span>
                <span className="font-display text-3xl text-beam-200">
                  $275,150
                </span>
              </div>
            </div>
          </div>

          <p className="mt-6 text-[12px] font-mono uppercase tracking-wider2 text-sand-300/60">
            <span className="text-beam-300">*</span> Agent commission is
            negotiable.
          </p>

          <div className="mt-10 max-w-2xl text-sand-100/75 leading-relaxed">
            <span className="text-sand-50">The difference: </span>
            roughly $25,150 in this example, in exchange for ~75 extra days,
            showings, financing risk, and active management of the listing.
            Sometimes that gap is worth it. Sometimes the cash path&apos;s
            certainty and speed is worth more than the spread. Depends on
            market conditions and your situation.
          </div>
        </div>
      </section>

      {/* Whats included */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            What&apos;s actually involved
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-px bg-sand-50/10 border border-sand-50/10 rounded-sm overflow-hidden">
            {INVOLVED.map((it) => (
              <div key={it.label} className="bg-ink-900 p-7 md:p-9">
                <div className="text-beam-300/90 mb-4">{it.icon}</div>
                <h3 className="font-display text-xl text-sand-50">
                  {it.label}
                </h3>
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
            See both numbers,{" "}
            <span className="italic text-beam-200">side by side.</span>
          </h2>
          <p className="mt-5 text-sand-100/75 leading-relaxed">
            We&apos;ll send you a written cash range and a written listing
            range for your specific property. Pick whichever fits, or pass
            entirely. No obligation either way.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link href="/find-my-path" className="btn-primary">
              Find My Path →
            </Link>
            <Link href="/cash-offer" className="btn-ghost">
              See the Cash Path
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
    body: "You drop your address; we pull comps, condition flags, recent sales, and tax records. We use this to set the realistic listing range for your zip.",
  },
  {
    day: "1–3",
    label: "Strategy call",
    body: "30-minute call to walk through the comps, agree on a listing price, set expectations for showings and timeline, and answer every question.",
  },
  {
    day: "3–14",
    label: "Pre-list prep",
    body: "Photography, staging guidance (you don't have to physically stage; we'll tell you what matters), MLS write-up, and disclosures. We coordinate.",
  },
  {
    day: "14",
    label: "Goes live",
    body: "Listed on the MLS plus syndication to Zillow, Realtor.com, Redfin, and our digital advertising. Showings start the same day in most markets.",
  },
  {
    day: "14–75+",
    label: "Showings & offers",
    body: "Active period. Showings, open houses if appropriate, weekly market updates. Days-on-market varies; in a buyer's market, expect extended timelines and additional holding costs (utilities, maintenance, mortgage).",
  },
  {
    day: "Under contract",
    label: "Inspection & appraisal",
    body: "Buyer inspection (10–14 days typical), repair negotiations, appraisal. The two highest-risk windows for the deal falling through; we manage both.",
  },
  {
    day: "+30–45 from contract",
    label: "Close",
    body: "Title work wraps. You sign at the title company (or remotely if you're out of state). Funds wire same day or next morning.",
  },
];

const INVOLVED = [
  {
    label: "Photography & marketing",
    body: "Professional photos, the MLS write-up, staging guidance, and digital advertising on the major portals. Set up so the listing actually compels a showing.",
    icon: <CameraSm />,
  },
  {
    label: "Showings & open houses",
    body: "Lockbox or showing service, scheduled showings, open houses where the market supports them. Weekly recap so you know what's working.",
    icon: <DoorSm />,
  },
  {
    label: "No-pressure consultation",
    body: "If the listing path isn't right for you, we'll walk you through the cash path on the same call. Same person, no handoff.",
    icon: <ChatSm />,
  },
];

function Row({
  label,
  value,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-sand-100/75">{label}</dt>
      <dd className="font-mono text-sand-50">{value}</dd>
    </div>
  );
}

/* Icons */
function CameraSm() {
  return (
    <svg viewBox="0 0 36 32" className="w-9 h-8">
      <path
        d="M 4 9 L 11 9 L 13 6 L 23 6 L 25 9 L 32 9 L 32 26 L 4 26 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle
        cx="18"
        cy="17"
        r="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
function DoorSm() {
  return (
    <svg viewBox="0 0 32 32" className="w-9 h-9">
      <path
        d="M 9 4 L 23 4 L 23 28 L 9 28 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="19" cy="17" r="1.2" fill="currentColor" />
    </svg>
  );
}
function ChatSm() {
  return (
    <svg viewBox="0 0 36 32" className="w-9 h-9">
      <path
        d="M 4 6 L 32 6 L 32 22 L 14 22 L 8 28 L 8 22 L 4 22 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
