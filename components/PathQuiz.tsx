"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AddressForm from "@/components/AddressForm";
import type { AddressParts } from "@/lib/google";

/**
 * Five-step Find My Path questionnaire.
 *
 *   Step 0, Address (skipped if address already in URL params)
 *   Step 1, Timeline
 *   Step 2, Property condition
 *   Step 3, Reason for selling
 *   Step 4, Property details (beds/baths/sqft)
 *   Step 5, Contact info  →  POSTs to /api/lead → GoHighLevel
 *
 * On success we show a "next steps" confirmation and the recommended path
 * (computed locally from the answers, just to give the user immediate value).
 */

type Step =
  | "address"
  | "timeline"
  | "condition"
  | "reason"
  | "details"
  | "contact"
  | "done";

type Answers = {
  address: AddressParts | null;
  timeline: string;       // asap | 30_days | 90_days | exploring
  condition: string;      // excellent | good | fair | needs_work
  reason: string;         // free text or preset
  beds: string;
  baths: string;
  sqft: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
};

const initial: Answers = {
  address: null,
  timeline: "",
  condition: "",
  reason: "",
  beds: "",
  baths: "",
  sqft: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  notes: "",
};

export default function PathQuiz() {
  const params = useSearchParams();
  const [step, setStep] = useState<Step>("address");
  const [answers, setAnswers] = useState<Answers>(initial);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pre-fill address from query string if the homepage form sent us here.
  useEffect(() => {
    const addr = params.get("addr");
    if (addr) {
      const lat = parseFloat(params.get("lat") || "0");
      const lng = parseFloat(params.get("lng") || "0");
      setAnswers((a) => ({
        ...a,
        address: {
          formatted: addr,
          street: params.get("street") || "",
          city: params.get("city") || "",
          state: params.get("state") || "",
          postalCode: params.get("zip") || "",
          lat,
          lng,
        },
      }));
      setStep("timeline");
    }
  }, [params]);

  /** Compute a recommended path from answers (informational only). */
  const recommendation = useMemo(() => computePath(answers), [answers]);

  function next(s: Step) {
    setStep(s);
  }

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: answers.firstName,
          lastName: answers.lastName,
          email: answers.email,
          phone: answers.phone,
          address1: answers.address?.street || "",
          city: answers.address?.city || "",
          state: answers.address?.state || "",
          postalCode: answers.address?.postalCode || "",
          timeline: answers.timeline,
          condition: answers.condition,
          reasonForSelling: answers.reason,
          beds: answers.beds,
          baths: answers.baths,
          sqft: answers.sqft,
          notes: answers.notes,
          pathPreference: recommendation.path,
          source: "find-my-path",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      setStep("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
      setSubmitting(false);
    }
  }

  // ----- progress -----
  const STEPS_ORDER: Step[] = [
    "address",
    "timeline",
    "condition",
    "reason",
    "details",
    "contact",
  ];
  const currentIdx = STEPS_ORDER.indexOf(step);
  const progress =
    step === "done" ? 100 : ((currentIdx + 1) / STEPS_ORDER.length) * 100;

  return (
    <div className="bracket-frame border border-sand-50/15 bg-ink-800/40 backdrop-blur rounded-sm p-6 md:p-10">
      {/* Progress bar */}
      {step !== "done" && (
        <div className="mb-8">
          <div className="flex justify-between font-mono text-[10px] tracking-widest2 uppercase text-sand-300/70 mb-2">
            <span>
              Question {Math.min(currentIdx + 1, STEPS_ORDER.length)} /{" "}
              {STEPS_ORDER.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-px bg-sand-50/15 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-beam-300 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* ============ Address ============ */}
      {step === "address" && (
        <div>
          <Header
            label="Question 01"
            title="Where's the home?"
            sub="Type your address. We'll pull comps and confirm location on the map."
          />
          <div className="mt-6">
            <AddressForm
              variant="compact"
              onSelected={(addr) => {
                setAnswers((a) => ({ ...a, address: addr }));
                next("timeline");
              }}
            />
          </div>
        </div>
      )}

      {/* ============ Timeline ============ */}
      {step === "timeline" && (
        <div>
          <Header
            label="Question 02"
            title="What's your timeline?"
            sub="Be honest, there are good answers in every column."
          />
          <Choices
            value={answers.timeline}
            onChange={(v) => {
              setAnswers((a) => ({ ...a, timeline: v }));
              next("condition");
            }}
            options={[
              { value: "asap", label: "Need to close ASAP", caption: "< 30 days" },
              { value: "30_days", label: "Within a month or two", caption: "30–60 days" },
              { value: "90_days", label: "Sometime this quarter", caption: "60–90 days" },
              { value: "exploring", label: "Just exploring options", caption: "No deadline" },
            ]}
          />
          <BackBar onBack={() => next("address")} />
        </div>
      )}

      {/* ============ Condition ============ */}
      {step === "condition" && (
        <div>
          <Header
            label="Question 03"
            title="What kind of shape is it in?"
            sub="Your honest take. We don't penalize 'needs work' answers. We just chart the right path for it."
          />
          <Choices
            value={answers.condition}
            onChange={(v) => {
              setAnswers((a) => ({ ...a, condition: v }));
              next("reason");
            }}
            options={[
              { value: "excellent", label: "Excellent", caption: "Move-in ready, recent updates" },
              { value: "good", label: "Good", caption: "Lived-in but well-kept" },
              { value: "fair", label: "Fair", caption: "Dated, some deferred maintenance" },
              { value: "needs_work", label: "Needs work", caption: "Major repairs, system issues" },
            ]}
          />
          <BackBar onBack={() => next("timeline")} />
        </div>
      )}

      {/* ============ Reason ============ */}
      {step === "reason" && (
        <div>
          <Header
            label="Question 04"
            title="What's driving the sale?"
            sub="Optional, but it helps us understand what 'success' actually looks like for you."
          />
          <Choices
            value={answers.reason}
            onChange={(v) => setAnswers((a) => ({ ...a, reason: v }))}
            options={[
              { value: "relocation", label: "Relocation / new job" },
              { value: "downsize", label: "Downsizing or upsizing" },
              { value: "inherited", label: "Inherited property" },
              { value: "divorce", label: "Divorce or separation" },
              { value: "financial", label: "Financial pressure" },
              { value: "tired_of_landlord", label: "Tired of being a landlord" },
              { value: "other", label: "Something else" },
            ]}
            twoCol
          />
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
            <button onClick={() => next("condition")} className="btn-outline">
              ← Back
            </button>
            <button
              onClick={() => next("details")}
              disabled={!answers.reason}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue →
            </button>
          </div>
        </div>
      )}

      {/* ============ Details ============ */}
      {step === "details" && (
        <div>
          <Header
            label="Question 05"
            title="Quick property specs"
            sub="Approximate is fine. We'll verify against tax records before any offer."
          />
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <Field
              label="Beds"
              type="number"
              value={answers.beds}
              onChange={(v) => setAnswers((a) => ({ ...a, beds: v }))}
              placeholder="3"
            />
            <Field
              label="Baths"
              type="number"
              value={answers.baths}
              onChange={(v) => setAnswers((a) => ({ ...a, baths: v }))}
              placeholder="2"
              step="0.5"
            />
            <Field
              label="Approx sqft"
              type="number"
              value={answers.sqft}
              onChange={(v) => setAnswers((a) => ({ ...a, sqft: v }))}
              placeholder="1850"
            />
          </div>
          <BackBar
            onBack={() => next("reason")}
            onNext={() => next("contact")}
            nextLabel="Continue →"
            nextDisabled={!answers.beds || !answers.baths}
          />
        </div>
      )}

      {/* ============ Contact ============ */}
      {step === "contact" && (
        <div>
          <Header
            label="Last Step"
            title="Where should we send the offer?"
            sub="One human will follow up. Not a CRM blast, not an SMS spray. We hate that too."
          />

          {/* Tease the recommendation so they know what's coming */}
          <div className="mt-6 mb-7 border border-beam-300/30 bg-beam-300/5 rounded-sm p-4 md:p-5 flex items-start gap-4">
            <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300/85 shrink-0 mt-1">
              Provisional Read
            </div>
            <div>
              <div className="text-sand-50">
                Based on your answers, your situation likely fits the{" "}
                <span className="font-display italic text-beam-200">
                  {recommendation.label}
                </span>{" "}
                path.
              </div>
              <div className="text-sand-100/70 text-sm mt-1">
                {recommendation.reason}
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="First name"
              value={answers.firstName}
              onChange={(v) => setAnswers((a) => ({ ...a, firstName: v }))}
              required
            />
            <Field
              label="Last name"
              value={answers.lastName}
              onChange={(v) => setAnswers((a) => ({ ...a, lastName: v }))}
            />
            <Field
              label="Email"
              type="email"
              value={answers.email}
              onChange={(v) => setAnswers((a) => ({ ...a, email: v }))}
              required
            />
            <Field
              label="Phone"
              type="tel"
              value={answers.phone}
              onChange={(v) => setAnswers((a) => ({ ...a, phone: v }))}
              placeholder="(210) 555-0143"
            />
          </div>

          <div className="mt-4">
            <Field
              label="Anything else we should know? (optional)"
              value={answers.notes}
              onChange={(v) => setAnswers((a) => ({ ...a, notes: v }))}
              textarea
            />
          </div>

          {error && (
            <div className="mt-4 border border-red-400/40 bg-red-500/10 rounded-sm px-4 py-3 text-sand-100 text-sm">
              {error}
            </div>
          )}

          <p className="mt-5 text-xs text-sand-300/60">
            By submitting you agree to be contacted by The Lightkeeper Group
            about your inquiry. We don&apos;t sell your information. Reply STOP
            to opt out at any time.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
            <button onClick={() => next("details")} className="btn-outline">
              ← Back
            </button>
            <button
              onClick={submit}
              disabled={
                submitting ||
                !answers.firstName ||
                !answers.email ||
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email)
              }
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Sending…" : "Light My Path →"}
            </button>
          </div>
        </div>
      )}

      {/* ============ Done ============ */}
      {step === "done" && (
        <div className="text-center py-8">
          <div className="eyebrow">Beam Lit</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-sand-50">
            We&apos;ve got it from here.
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-sand-100/80 leading-relaxed">
            We&apos;ll reach out within one business day with a written
            offer range and the side-by-side numbers for both paths. No
            obligation, no follow-up spray.
          </p>
          <div className="mt-8 inline-block border border-beam-300/40 rounded-sm px-6 py-4">
            <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300/85">
              Path indicated
            </div>
            <div className="font-display text-2xl text-sand-50 mt-1">
              {recommendation.label}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  UI helpers                                                        */
/* ------------------------------------------------------------------ */

function Header({
  label,
  title,
  sub,
}: {
  label: string;
  title: string;
  sub?: string;
}) {
  return (
    <div>
      <div className="eyebrow">{label}</div>
      <h2 className="mt-2 font-display text-3xl md:text-4xl text-sand-50 leading-tight">
        {title}
      </h2>
      {sub && (
        <p className="mt-3 text-sand-100/75 leading-relaxed max-w-xl">{sub}</p>
      )}
    </div>
  );
}

function Choices({
  value,
  onChange,
  options,
  twoCol,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string; caption?: string }[];
  twoCol?: boolean;
}) {
  return (
    <ul className={`mt-6 grid gap-3 ${twoCol ? "sm:grid-cols-2" : ""}`}>
      {options.map((o) => {
        const active = value === o.value;
        return (
          <li key={o.value}>
            <button
              type="button"
              onClick={() => onChange(o.value)}
              className={`w-full text-left flex items-center justify-between gap-4 px-5 py-4 rounded-sm border transition-colors ${
                active
                  ? "border-beam-300 bg-beam-300/10 text-sand-50"
                  : "border-sand-50/15 hover:border-beam-300/50 text-sand-100"
              }`}
            >
              <span>
                <span className="block font-display text-lg leading-snug">
                  {o.label}
                </span>
                {o.caption && (
                  <span className="block font-mono text-[11px] tracking-wider2 uppercase text-sand-300/70 mt-0.5">
                    {o.caption}
                  </span>
                )}
              </span>
              <span
                className={`shrink-0 w-4 h-4 rounded-full border ${
                  active ? "bg-beam-300 border-beam-300" : "border-sand-50/30"
                }`}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
  textarea,
  step,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  textarea?: boolean;
  step?: string;
}) {
  const cn =
    "w-full bg-transparent border-0 border-b border-sand-50/25 focus:border-beam-300 focus:outline-none px-1 py-2.5 text-sand-50 placeholder:text-sand-300/40";
  return (
    <label className="block">
      <span className="block font-mono text-[10px] tracking-widest2 uppercase text-sand-300/80">
        {label}
        {required && <span className="text-beam-300 ml-1">*</span>}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className={cn + " resize-none"}
        />
      ) : (
        <input
          type={type}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={cn}
        />
      )}
    </label>
  );
}

function BackBar({
  onBack,
  onNext,
  nextLabel,
  nextDisabled,
}: {
  onBack: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
}) {
  return (
    <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
      <button onClick={onBack} className="btn-outline">
        ← Back
      </button>
      {onNext && (
        <button
          onClick={onNext}
          disabled={nextDisabled}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {nextLabel || "Continue →"}
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Path recommendation logic, heuristic, transparent to the user.   */
/* ------------------------------------------------------------------ */

function computePath(a: Answers): {
  path: "cash" | "mls" | "undecided";
  label: string;
  reason: string;
} {
  let cashScore = 0;
  let mlsScore = 0;

  if (a.timeline === "asap") cashScore += 3;
  if (a.timeline === "30_days") cashScore += 2;
  if (a.timeline === "90_days") mlsScore += 1;
  if (a.timeline === "exploring") mlsScore += 2;

  if (a.condition === "excellent") mlsScore += 3;
  if (a.condition === "good") mlsScore += 2;
  if (a.condition === "fair") cashScore += 1;
  if (a.condition === "needs_work") cashScore += 3;

  if (a.reason === "inherited" || a.reason === "divorce" || a.reason === "financial")
    cashScore += 2;
  if (a.reason === "downsize" || a.reason === "relocation") mlsScore += 1;

  if (!a.timeline && !a.condition) {
    return {
      path: "undecided",
      label: "Hybrid, let's talk",
      reason:
        "Not enough info yet. A 15-minute call will tell us a lot more than another form question.",
    };
  }

  if (Math.abs(cashScore - mlsScore) <= 1) {
    return {
      path: "undecided",
      label: "Hybrid, let's talk",
      reason:
        "It's a close call between the two paths. We'll run the actual numbers for both before recommending.",
    };
  }
  if (cashScore > mlsScore) {
    return {
      path: "cash",
      label: "Quick Cash Sale",
      reason:
        "Speed and certainty look like the higher-value lever for your situation.",
    };
  }
  return {
    path: "mls",
    label: "Full MLS Listing",
    reason:
      "You appear to have the runway and the property profile to maximize price on the open market.",
  };
}
