import Link from "next/link";

export default function Footer() {
  const phone = process.env.NEXT_PUBLIC_PHONE || "210-361-9689";
  const phoneE164 = process.env.NEXT_PUBLIC_PHONE_E164 || "+12103619689";

  return (
    <footer className="relative z-[2] border-t border-sand-50/10 bg-ink-950 mt-24">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 py-14 grid gap-12 md:grid-cols-12">
        {/* Brand block */}
        <div className="md:col-span-5">
          <div className="font-display text-2xl text-sand-50">
            The Lightkeeper{" "}
            <span className="italic text-beam-200">Group</span>
          </div>
          <p className="mt-3 max-w-sm text-sand-100/70 text-sm leading-relaxed">
            We don&apos;t take a side. We help you read the map and pick the
            route that actually fits.
          </p>
          <div className="mt-6 font-mono text-[11px] tracking-widest2 uppercase text-sand-300/70">
            Nationwide
          </div>
        </div>

        {/* Nav columns */}
        <div className="md:col-span-3">
          <div className="eyebrow mb-4">Explore</div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/mls" className="text-sand-100/85 hover:text-beam-200">
                MLS Listing
              </Link>
            </li>
            <li>
              <Link href="/cash-offer" className="text-sand-100/85 hover:text-beam-200">
                Cash Offer
              </Link>
            </li>
            <li>
              <Link href="/find-my-path" className="text-sand-100/85 hover:text-beam-200">
                Find My Path
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-sand-100/85 hover:text-beam-200">
                About
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="eyebrow mb-4">Get In Touch</div>
          <a
            href={`tel:${phoneE164}`}
            className="font-display text-3xl text-sand-50 hover:text-beam-200 transition-colors"
          >
            {phone}
          </a>
          <p className="mt-4 text-sand-100/70 text-sm">
            Free consultation. No obligation. We&apos;ll listen first, then
            light the path.
          </p>
          <Link
            href="/find-my-path"
            className="btn-primary mt-5"
          >
            Find My Path →
          </Link>
        </div>
      </div>

      <div className="border-t border-sand-50/10">
        <div className="mx-auto max-w-[1600px] px-5 md:px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-wider2 text-sand-300/60">
          <div>
            © {new Date().getFullYear()} The Lightkeeper Group · All Vessels Welcome
          </div>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-beam-200">Privacy</Link>
            <Link href="/about" className="hover:text-beam-200">Terms</Link>
            <span>Equal Housing Opportunity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
