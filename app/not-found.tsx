import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-ink-grad min-h-[60vh] flex items-center">
      <div className="mx-auto max-w-2xl px-5 md:px-8 text-center py-24">
        <div className="font-mono text-[11px] tracking-widest2 uppercase text-beam-300/85">
          404 · Off course
        </div>
        <h1 className="mt-4 font-display text-6xl md:text-7xl text-sand-50">
          You&apos;re{" "}
          <span className="italic text-beam-300">a bit off the map.</span>
        </h1>
        <p className="mt-6 text-sand-100/75 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist, or maybe it
          drifted out to sea. Let&apos;s get you back on course.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/find-my-path" className="btn-ghost">
            Find My Path
          </Link>
        </div>
      </div>
    </section>
  );
}
