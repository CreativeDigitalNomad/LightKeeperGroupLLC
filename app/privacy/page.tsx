import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | The Lightkeeper Group",
  description:
    "How The Lightkeeper Group collects, uses, and protects information you submit through this site.",
};

export default function PrivacyPage() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <div className="eyebrow">Privacy Policy</div>
        <h1 className="mt-4 font-display text-4xl md:text-5xl text-sand-50 leading-[1.05]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sand-300/70 font-mono text-[12px] tracking-wider2 uppercase">
          Last updated: January 2026
        </p>

        <div className="mt-10 space-y-6 text-sand-100/80 leading-relaxed">
          <p>
            This is a placeholder privacy policy. Replace the copy in{" "}
            <code className="font-mono text-beam-200">app/privacy/page.tsx</code>{" "}
            with your reviewed legal text before going live.
          </p>

          <h2 className="font-display text-2xl text-sand-50 mt-10">
            What we collect
          </h2>
          <p>
            When you submit the address form or the Find My Path questionnaire,
            we collect the property address, contact details you provide
            (name, email, phone), and the answers to questionnaire steps.
          </p>

          <h2 className="font-display text-2xl text-sand-50 mt-10">
            How we use it
          </h2>
          <p>
            Your information is used to prepare your consultation, run comps,
            and connect you to a buyer or local agent if you choose to move
            forward. We may contact you by email or SMS about your inquiry.
          </p>

          <h2 className="font-display text-2xl text-sand-50 mt-10">
            SMS &amp; email consent
          </h2>
          <p>
            By submitting a form on this site, you consent to receive
            transactional and follow-up communications from The Lightkeeper
            Group. Message and data rates may apply. You can reply STOP to
            opt out of SMS at any time, or use the unsubscribe link in any
            email.
          </p>

          <h2 className="font-display text-2xl text-sand-50 mt-10">
            Sharing
          </h2>
          <p>
            We do not sell your information. We share it only with the
            specific buyer or licensed agent matched to your inquiry, and
            with vendors required to operate the site (CRM, hosting,
            analytics).
          </p>

          <h2 className="font-display text-2xl text-sand-50 mt-10">
            Contact
          </h2>
          <p>
            Questions about this policy? Call{" "}
            <a
              href="tel:+12103619689"
              className="text-beam-200 hover:text-beam-300 underline"
            >
              210-361-9689
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
