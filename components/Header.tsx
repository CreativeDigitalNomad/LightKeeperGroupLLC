"use client";

import Link from "next/link";
import { useState } from "react";

const NAV = [
  { href: "/mls", label: "MLS Listing" },
  { href: "/cash-offer", label: "Cash Offer" },
  { href: "/find-my-path", label: "Find My Path" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 pt-6 md:pt-8 flex items-center justify-between gap-6">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 shrink-0"
          aria-label="The Lightkeeper Group, home"
        >
          <BrandMark />
          <div className="leading-tight">
            <div className="font-display text-[20px] md:text-[22px] tracking-tight text-sand-50">
              The Lightkeeper{" "}
              <span className="italic text-beam-200">Group</span>
            </div>
          </div>
        </Link>

        {/* Right cluster: nav + CTA, grouped together (no big dead-space gap) */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-7">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="font-mono text-[12px] tracking-widest2 uppercase text-sand-100/85 hover:text-beam-200 transition-colors"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/find-my-path" className="btn-ghost">
            Get Offer →
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden inline-flex flex-col gap-1.5 p-2 -mr-2 text-sand-50"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-6 bg-current transition-transform ${
              open ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-current transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-current transition-transform ${
              open ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ${
          open ? "max-h-[400px]" : "max-h-0"
        }`}
      >
        <nav className="mx-5 mt-5 mb-2 border border-sand-50/10 bg-ink-800/60 backdrop-blur rounded-sm divide-y divide-sand-50/10">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block px-5 py-4 font-mono text-[13px] tracking-wider2 uppercase text-sand-100 hover:bg-beam-300/10 hover:text-beam-200"
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/find-my-path"
            onClick={() => setOpen(false)}
            className="block px-5 py-4 font-mono text-[13px] tracking-wider2 uppercase text-beam-200 hover:bg-beam-300/10"
          >
            Get Offer →
          </Link>
        </nav>
      </div>
    </header>
  );
}

function BrandMark() {
  return (
    <svg
      viewBox="0 0 40 48"
      className="w-8 h-10 md:w-9 md:h-11 text-beam-300"
      aria-hidden="true"
    >
      <line x1="20" y1="2" x2="20" y2="8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="20" cy="2" r="1.6" fill="currentColor" />
      <path d="M 14 12 L 20 8 L 26 12 Z" fill="currentColor" opacity="0.85" />
      <rect x="13" y="12" width="14" height="2" fill="currentColor" />
      <rect x="15" y="14" width="10" height="8" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="20" cy="18" r="2.6" fill="currentColor" />
      <rect x="13" y="22" width="14" height="2" fill="currentColor" />
      <path d="M 14 24 L 26 24 L 27 38 L 13 38 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <line x1="20" y1="24" x2="20" y2="38" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
      <rect x="11" y="38" width="18" height="3" fill="currentColor" />
      <rect x="9" y="41" width="22" height="2" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
