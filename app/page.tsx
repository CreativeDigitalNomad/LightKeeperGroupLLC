import Link from "next/link";
import AddressForm from "@/components/AddressForm";
import Lighthouse from "@/components/Lighthouse";
import PathCards from "@/components/PathCards";
import Misconceptions from "@/components/Misconceptions";
import FreeMoveBanner from "@/components/FreeMoveBanner";

export default function HomePage() {
  return (
    <>
      {/* ===========================  HERO  ============================== */}
      <section className="relative overflow-hidden bg-ink-grad">
        {/* Atmosphere */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 75% 20%, rgba(245,184,77,0.10), transparent 60%)",
          }}
        />

        <div className="mx-auto max-w-[1600px] px-5 md:px-8 pt-10 md:pt-14 pb-12 md:pb-16 relative">
          <div className="grid gap-10 lg:gap-14 lg:grid-cols-12 items-start">
            {/* LEFT: copy + form */}
            <div className="lg:col-span-7 animate-rise">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-widest2 uppercase text-beam-300/90 whitespace-nowrap">
                <span className="block w-8 h-px bg-beam-300/80" />
                <span className="text-sand-200/80">Nationwide</span>
              </div>

              <h1 className="mt-6 font-display text-[54px] sm:text-[68px] lg:text-[84px] leading-[0.98] tracking-tight text-sand-50">
                Lost in
                <br />
                the fog?
                <br />
                <span className="block mt-2">
                  We&apos;ll{" "}
                  <span className="italic text-beam-300">light your</span>
                  <br />
                  <span className="italic text-beam-300">way home.</span>
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-sand-100/80 text-lg leading-relaxed">
                As a licensed real estate agent and investor, we walk you
                through both options and let you pick what&apos;s right for
                you and your situation.
              </p>

              <div className="mt-10">
                <AddressForm />
              </div>
            </div>

            {/* RIGHT: lighthouse (left-anchored) + coords (right-anchored) */}
            <div className="lg:col-span-5 relative animate-fade hidden lg:block">
              <div className="relative mx-auto" style={{ maxWidth: 420 }}>
                {/* Coordinates strip, anchored to right edge */}
                <div className="absolute -top-2 right-0 text-right z-10">
                  <div className="font-mono text-[11px] tracking-widest2 uppercase text-beam-300/90">
                    Bearing 000°
                  </div>
                  <div className="mt-1 font-mono text-[10px] tracking-widest2 uppercase text-sand-300/55">
                    Lighthouse No. 827503
                  </div>
                  <div className="font-mono text-[10px] tracking-widest2 uppercase text-sand-300/55">
                    All vessels welcome
                  </div>
                </div>
                {/* Lighthouse, sized to roughly match left-column height */}
                <div style={{ maxWidth: 340 }}>
                  <Lighthouse className="-mt-2" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <svg
          className="block w-full h-8 md:h-12 text-ink-950"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0,30 Q360,60 720,30 T1440,30 L1440,60 L0,60 Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* =========================  THE PATHS  =========================== */}
      <section className="py-32 md:py-40">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8">
          <header className="max-w-3xl">
            <div className="eyebrow">The Two Paths</div>
            <h2 className="mt-5 font-display text-4xl md:text-5xl text-sand-50 leading-[1.05]">
              Two routes home.{" "}
              <span className="italic text-beam-200">No favorites.</span>
            </h2>
            <p className="mt-7 text-sand-100/75 leading-relaxed text-lg">
              Wondering what path you should take? Below is a side-by-side of
              how each path works. Speed and certainty on one side, highest
              price on the other. Read both, then decide which one makes
              sense for your situation.
            </p>
          </header>

          <div className="mt-20">
            <PathCards />
          </div>

          <div className="mt-16 text-center">
            <Link href="/mls" className="btn-outline">
              Compare paths in detail →
            </Link>
          </div>
        </div>
      </section>

      {/* ====================  HOW IT WORKS / TIMELINE  ================== */}
      <section className="py-28 md:py-36 border-y border-sand-50/10 bg-ink-900/40">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8">
          <header className="max-w-3xl">
            <div className="eyebrow">From First Drop to Closing</div>
            <h2 className="mt-5 font-display text-4xl md:text-5xl text-sand-50 leading-[1.05]">
              How the consultation actually works
            </h2>
          </header>

          <ol className="mt-20 grid gap-10 md:gap-14 md:grid-cols-4 relative">
            {STEPS.map((s, i) => (
              <li key={s.label} className="relative">
                <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300/80">
                  Step {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 font-display text-2xl text-sand-50">
                  {s.label}
                </h3>
                <p className="mt-3 text-sand-100/75 text-[15px] leading-relaxed">
                  {s.body}
                </p>
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-1.5 -right-7 w-14 h-px bg-beam-300/30" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ========================  MISCONCEPTIONS  ======================= */}
      <section className="py-32 md:py-40">
        <Misconceptions />
      </section>

      {/* ========================  FREE-MOVE BANNER  ===================== */}
      <FreeMoveBanner />

      {/* ============================  CTA  ============================== */}
      <section className="py-28 md:py-36">
        <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
          <div className="eyebrow">Ready When You Are</div>
          <h2 className="mt-5 font-display text-4xl md:text-6xl text-sand-50 leading-[1.05]">
            Five questions.{" "}
            <span className="italic text-beam-200">One clear answer.</span>
          </h2>
          <p className="mt-7 text-sand-100/75 leading-relaxed text-lg max-w-2xl mx-auto">
            Our short Find My Path questionnaire walks through cash, listing,
            and hybrid for your specific property. No obligation either way.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/find-my-path" className="btn-primary">
              Find My Path →
            </Link>
            <Link href="/mls" className="btn-ghost">
              See the MLS Path
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const STEPS = [
  {
    label: "You drop a pin",
    body: "Enter your address. We pull current market data, comps, and condition indicators. Nothing leaves your screen.",
  },
  {
    label: "We chart both routes",
    body: "Get a side-by-side: estimated cash offer range, listing range, and the net-after-cost picture for each. Real numbers, not 'up to' ranges.",
  },
  {
    label: "Discovery call",
    body: "We talk options and pick a path forward, cash offer or listed on the MLS. We'd rather you don't sell than sell wrong.",
  },
  {
    label: "We get to work",
    body: "We begin the sales process and work towards selling your home.",
  },
];
