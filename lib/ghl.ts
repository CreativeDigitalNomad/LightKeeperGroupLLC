/**
 * Server-side GoHighLevel client.
 *
 * Uses the LeadConnector v2 API:
 *   https://services.leadconnectorhq.com
 *
 * Auth header is `Authorization: Bearer <PIT>` where PIT is a Private
 * Integration Token (created in GHL → Settings → My Staff → Private
 * Integrations).  See .env.example for required scopes.
 */

const GHL_BASE = "https://services.leadconnectorhq.com";
const GHL_VERSION = "2021-07-28";

type RequiredEnv = {
  apiKey: string;
  locationId: string;
};

function readEnv(): RequiredEnv | { error: string } {
  const apiKey = process.env.GHL_API_KEY;
  const locationId = process.env.GHL_LOCATION_ID;
  if (!apiKey) return { error: "GHL_API_KEY is not set" };
  if (!locationId) return { error: "GHL_LOCATION_ID is not set" };
  return { apiKey, locationId };
}

function defaultTags(): string[] {
  const raw = process.env.GHL_DEFAULT_TAGS || "lightkeeper-web,new-lead";
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export type LeadPayload = {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  // Address
  address1?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  // Path / quiz answers
  pathPreference?: "cash" | "mls" | "undecided";
  timeline?: string;            // "asap" | "30_days" | "90_days" | "exploring"
  condition?: string;           // "excellent" | "good" | "fair" | "needs_work"
  beds?: number | string;
  baths?: number | string;
  sqft?: number | string;
  reasonForSelling?: string;
  notes?: string;
  source?: string;              // page slug
  extraTags?: string[];
};

export type GHLResult =
  | { ok: true; contactId: string }
  | { ok: false; error: string; status?: number };

/**
 * Push (or upsert) a contact into GoHighLevel.
 *
 * We use the upsert endpoint so a return visitor with the same email/phone
 * doesn't create duplicates.
 */
export async function upsertContact(lead: LeadPayload): Promise<GHLResult> {
  const env = readEnv();
  if ("error" in env) return { ok: false, error: env.error };

  const tags = Array.from(
    new Set([
      ...defaultTags(),
      ...(lead.pathPreference ? [`path:${lead.pathPreference}`] : []),
      ...(lead.source ? [`src:${lead.source}`] : []),
      ...(lead.extraTags || []),
    ])
  );

  // Custom fields stored as `customFields: [{ key, field_value }]`.
  // The GHL workflow can read these without you needing to pre-create them
  // (GHL will auto-create on first write for most plans; otherwise create
  // them in Settings → Custom Fields and they'll just match by key).
  const customFields = [
    lead.pathPreference && {
      key: "path_preference",
      field_value: lead.pathPreference,
    },
    lead.timeline && { key: "timeline", field_value: lead.timeline },
    lead.condition && { key: "property_condition", field_value: lead.condition },
    lead.beds !== undefined && { key: "beds", field_value: String(lead.beds) },
    lead.baths !== undefined && { key: "baths", field_value: String(lead.baths) },
    lead.sqft !== undefined && { key: "sqft", field_value: String(lead.sqft) },
    lead.reasonForSelling && {
      key: "reason_for_selling",
      field_value: lead.reasonForSelling,
    },
    lead.notes && { key: "notes", field_value: lead.notes },
  ].filter(Boolean);

  const body = {
    locationId: env.locationId,
    firstName: lead.firstName,
    lastName: lead.lastName || "",
    email: lead.email,
    phone: lead.phone || "",
    address1: lead.address1 || "",
    city: lead.city || "",
    state: lead.state || "",
    postalCode: lead.postalCode || "",
    country: "US",
    source: lead.source || "Lightkeeper Web",
    tags,
    customFields,
  };

  try {
    const res = await fetch(`${GHL_BASE}/contacts/upsert`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.apiKey}`,
        Version: GHL_VERSION,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      // GHL doesn't need keepalive but we want to fail loudly on slow API:
      cache: "no-store",
    });

    if (!res.ok) {
      const text = await res.text();
      return {
        ok: false,
        status: res.status,
        error: `GHL ${res.status}: ${text.slice(0, 400)}`,
      };
    }

    const data = (await res.json()) as {
      contact?: { id: string };
      new?: boolean;
    };
    const id = data.contact?.id;
    if (!id) {
      return { ok: false, error: "GHL response missing contact.id" };
    }
    return { ok: true, contactId: id };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown GHL error",
    };
  }
}

/**
 * Optionally drop the new contact straight into a pipeline opportunity.
 * No-op if GHL_PIPELINE_ID / GHL_PIPELINE_STAGE_ID are not configured.
 */
export async function maybeCreateOpportunity(
  contactId: string,
  lead: LeadPayload
): Promise<{ ok: boolean; error?: string; opportunityId?: string }> {
  const pipelineId = process.env.GHL_PIPELINE_ID;
  const stageId = process.env.GHL_PIPELINE_STAGE_ID;
  const env = readEnv();
  if ("error" in env) return { ok: false, error: env.error };
  if (!pipelineId || !stageId) return { ok: true };

  const name =
    [lead.address1, lead.city].filter(Boolean).join(", ") ||
    `${lead.firstName} ${lead.lastName || ""}`.trim();

  try {
    const res = await fetch(`${GHL_BASE}/opportunities/`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.apiKey}`,
        Version: GHL_VERSION,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        locationId: env.locationId,
        pipelineId,
        pipelineStageId: stageId,
        contactId,
        name,
        status: "open",
        source: lead.source || "Lightkeeper Web",
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      const text = await res.text();
      return { ok: false, error: `GHL opp ${res.status}: ${text.slice(0, 300)}` };
    }
    const data = (await res.json()) as { opportunity?: { id: string } };
    return { ok: true, opportunityId: data.opportunity?.id };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown opp error",
    };
  }
}
