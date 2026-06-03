import { createHmac, timingSafeEqual } from "node:crypto";

export interface SmartleadCampaignDraft {
  name: string;
  sequences: Array<{
    step: number;
    subject: string;
    body: string;
    delay_days: number;
  }>;
}

export interface SmartleadLead {
  email: string;
  first_name?: string;
  last_name?: string;
  company_name?: string;
  custom_fields?: Record<string, string>;
}

export interface SmartleadWebhookEvent {
  event_type: string;
  campaign_id?: string;
  lead_email?: string;
  reply_body?: string;
  subject?: string;
}

function useMock(apiKey?: string): boolean {
  return !apiKey || apiKey === "mock" || apiKey.startsWith("mock_");
}

export async function createCampaignDraft(
  draft: SmartleadCampaignDraft,
  apiKey?: string
): Promise<{ campaign_id: string; status: string }> {
  if (useMock(apiKey)) {
    return {
      campaign_id: `sl-mock-${Date.now()}`,
      status: "draft",
    };
  }
  const res = await fetch("https://server.smartlead.ai/api/v1/campaigns", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(draft),
  });
  if (!res.ok) throw new Error(`Smartlead create campaign failed: ${res.status}`);
  const data = (await res.json()) as { id?: string };
  return { campaign_id: String(data.id), status: "draft" };
}

export async function pushLeads(
  campaignId: string,
  leads: SmartleadLead[],
  apiKey?: string
): Promise<{ added: number }> {
  if (useMock(apiKey)) {
    return { added: leads.length };
  }
  const res = await fetch(
    `https://server.smartlead.ai/api/v1/campaigns/${campaignId}/leads`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ leads }),
    }
  );
  if (!res.ok) throw new Error(`Smartlead push leads failed: ${res.status}`);
  return { added: leads.length };
}

export async function launchCampaign(
  campaignId: string,
  apiKey?: string
): Promise<{ status: string }> {
  if (useMock(apiKey)) {
    return { status: "active" };
  }
  const res = await fetch(
    `https://server.smartlead.ai/api/v1/campaigns/${campaignId}/start`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
    }
  );
  if (!res.ok) throw new Error(`Smartlead launch failed: ${res.status}`);
  return { status: "active" };
}

export function verifyWebhookSignature(
  payload: string,
  signature: string | null,
  secret: string
): boolean {
  if (!signature || !secret) return false;
  const expected = createHmac("sha256", secret).update(payload).digest("hex");
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  } catch {
    return false;
  }
}

export function parseWebhookPayload(body: unknown): SmartleadWebhookEvent {
  const b = body as Record<string, unknown>;
  return {
    event_type: String(b.event_type ?? b.type ?? "reply"),
    campaign_id: b.campaign_id ? String(b.campaign_id) : undefined,
    lead_email: b.lead_email ? String(b.lead_email) : String(b.email ?? ""),
    reply_body: b.reply_body ? String(b.reply_body) : String(b.body ?? ""),
    subject: b.subject ? String(b.subject) : undefined,
  };
}
