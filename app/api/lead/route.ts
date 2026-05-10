import { NextResponse } from "next/server";
import {
  upsertContact,
  maybeCreateOpportunity,
  type LeadPayload,
} from "@/lib/ghl";

export const runtime = "nodejs";
// Don't try to prerender, this is a POST-only endpoint.
export const dynamic = "force-dynamic";

const ALLOWED_PATHS = new Set(["cash", "mls", "undecided"]);

function bad(msg: string, status = 400) {
  return NextResponse.json({ ok: false, error: msg }, { status });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid JSON body");
  }

  if (typeof body !== "object" || !body) return bad("Empty body");
  const b = body as Record<string, unknown>;

  // Required: at least one way to reach them + a name
  const firstName = String(b.firstName || "").trim();
  const email = String(b.email || "").trim();
  const phone = String(b.phone || "").trim();

  if (!firstName) return bad("First name is required");
  if (!email && !phone) return bad("Email or phone is required");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return bad("Invalid email");
  }

  const path = String(b.pathPreference || "").trim();
  const pathPreference = ALLOWED_PATHS.has(path)
    ? (path as LeadPayload["pathPreference"])
    : undefined;

  const lead: LeadPayload = {
    firstName,
    lastName: String(b.lastName || "").trim(),
    email,
    phone,
    address1: String(b.address1 || "").trim(),
    city: String(b.city || "").trim(),
    state: String(b.state || "").trim(),
    postalCode: String(b.postalCode || "").trim(),
    pathPreference,
    timeline: b.timeline ? String(b.timeline) : undefined,
    condition: b.condition ? String(b.condition) : undefined,
    beds: b.beds as string | number | undefined,
    baths: b.baths as string | number | undefined,
    sqft: b.sqft as string | number | undefined,
    reasonForSelling: b.reasonForSelling
      ? String(b.reasonForSelling)
      : undefined,
    notes: b.notes ? String(b.notes) : undefined,
    source: b.source ? String(b.source) : "homepage",
  };

  const result = await upsertContact(lead);

  if (!result.ok) {
    // Log server-side for ops; user gets a friendly message.
    console.error("[GHL] upsert failed:", result.error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't reach our intake system. Please call us at " +
          (process.env.NEXT_PUBLIC_PHONE || "210-361-9689") +
          " and we'll get this sorted.",
      },
      { status: 502 }
    );
  }

  // Opportunity is best-effort, don't fail the user flow if it doesn't work.
  const opp = await maybeCreateOpportunity(result.contactId, lead);
  if (!opp.ok) console.warn("[GHL] opportunity skipped:", opp.error);

  return NextResponse.json({
    ok: true,
    contactId: result.contactId,
    opportunityId: opp.opportunityId,
  });
}

export async function GET() {
  return NextResponse.json(
    { ok: true, message: "Lightkeeper lead endpoint. POST JSON to submit." },
    { status: 200 }
  );
}
