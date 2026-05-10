import Link from "next/link";
import Lighthouse from "@/components/Lighthouse";

export const metadata = {
  title: "About | The Lightkeeper Group",
  description:
    "We don't take a side. We read the map and help you pick the route.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink-grad pt-16 md:pt-24 pb-20 border-b border-sand-50/10 overflow-hidden">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow">About</div>
            <p className="mt-7 max-w-xl text-sand-100/85 text-lg leading-relaxed">
              We sit on the other side of that table. Our advice doesn&apos;t
              depend on which path you pick: we can buy your house{" "}
              <span className="font-display italic text-beam-200">or</span>{" "}
              we can list it ourselves. Because of this, we show you the
              best path forward for your situation and goals.
            </p>
            <p className="mt-5 max-w-xl text-sand-100/85 text-lg leading-relaxed">
              Our team is comprised of licensed agents and investors with
              over 40 years of real estate experience. This isn&apos;t what
              we do, it&apos;s who we are. We&apos;ve seen it all and can
              truly help in your home-selling journey.
            </p>
          </div>
          <div className="lg:col-span-5 hidden md:block">
            <div className="relative max-w-sm mx-auto">
              <Lighthouse className="opacity-90" />
            </div>
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="py-20 md:py-24 border-y border-sand-50/10 bg-ink-900/40">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl text-sand-50 leading-[1.05] max-w-3xl">
            Where we work
          </h2>
          <p className="mt-5 max-w-2xl text-sand-100/75 leading-relaxed">
            Our buyer network and agent network reach every market in the
            country. Whether you&apos;re selling a home across town or
            across the country, we have you covered.
          </p>

          <div className="mt-12 max-w-md">
            <div className="border border-sand-50/15 rounded-sm p-7 bracket-frame">
              <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300/85">
                Coast to Coast
              </div>
              <div className="mt-3 font-display text-3xl text-sand-50">
                Nationwide
              </div>
              <div className="mt-2 font-mono text-[11px] tracking-wider2 uppercase text-sand-300/70">
                All 50 states · Buyer &amp; agent network in every major market
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 text-center">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="eyebrow">Talk to a Human</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-sand-50">
            Questions before you fill out anything?
          </h2>
          <p className="mt-5 text-sand-100/75 leading-relaxed">
            Call us. Real number, real human, real conversation.
          </p>
          <a
            href={`tel:${process.env.NEXT_PUBLIC_PHONE_E164 || "+12103619689"}`}
            className="mt-8 inline-block font-display text-5xl md:text-6xl text-beam-300 hover:text-beam-200 transition-colors"
          >
            {process.env.NEXT_PUBLIC_PHONE || "210-361-9689"}
          </a>
          <div className="mt-10">
            <Link href="/find-my-path" className="btn-primary">
              Or take the questionnaire →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
