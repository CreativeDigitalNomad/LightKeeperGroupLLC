import { Suspense } from "react";
import PathQuiz from "@/components/PathQuiz";
import Lighthouse from "@/components/Lighthouse";

export const metadata = {
  title: "Find My Path | Lightkeeper",
  description:
    "Five short questions. We'll tell you which path, cash, MLS, or hybrid, actually fits your situation.",
};

export default function FindMyPathPage() {
  return (
    <section className="bg-ink-grad min-h-[calc(100vh-200px)] py-12 md:py-16">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8">
        {/* Page header (centered above the two-column layout) */}
        <div className="text-center mb-10 md:mb-14 max-w-3xl mx-auto">
          <div className="eyebrow">Find My Path</div>
          <h1 className="mt-4 font-display text-5xl md:text-6xl text-sand-50 leading-[0.98]">
            Five questions.{" "}
            <span className="italic text-beam-300">One clear answer.</span>
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-sand-100/75 leading-relaxed">
            About 90 seconds. No obligation. We&apos;ll send you a side-by-side
            comparison for both paths so you can decide with the actual
            numbers in front of you.
          </p>
        </div>

        {/* Two-column: quiz on left, lighthouse on right */}
        <div className="grid gap-10 lg:gap-14 lg:grid-cols-12 items-start">
          {/* LEFT: questionnaire */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="border border-sand-50/10 bg-ink-800/40 rounded-sm p-10 text-center text-sand-300/60 font-mono text-[11px] tracking-widest2 uppercase">
                  Lighting the lamp…
                </div>
              }
            >
              <PathQuiz />
            </Suspense>
          </div>

          {/* RIGHT: lighthouse companion (sticky on desktop) */}
          <aside className="lg:col-span-5 hidden lg:block animate-fade">
            <div className="lg:sticky lg:top-12">
              <div className="relative mx-auto" style={{ maxWidth: 380 }}>
                {/* Bearing strip, anchored right */}
                <div className="absolute -top-2 right-0 text-right z-10">
                  <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300/85">
                    Bearing locked
                  </div>
                  <div className="mt-1 font-mono text-[9px] tracking-widest2 uppercase text-sand-300/55">
                    Charting your path
                  </div>
                </div>
                {/* Lighthouse, left-anchored to keep antenna left of bearing strip */}
                <div style={{ maxWidth: 300 }}>
                  <Lighthouse className="-mt-2" />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
