import * as smartlead from "@cursor4outbound/integrations/smartlead";
import { NextResponse } from "next/server";
import { createSupabaseServiceClient } from "@/lib/outbound/supabase/server";

export async function POST(req: Request) {
  const raw = await req.text();
  const signature = req.headers.get("x-smartlead-signature");
  const secret = process.env.SMARTLEAD_WEBHOOK_SECRET ?? "";

  if (secret && !smartlead.verifyWebhookSignature(raw, signature, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const body = JSON.parse(raw) as unknown;
  const event = smartlead.parseWebhookPayload(body);
  const supabase = createSupabaseServiceClient();

  const externalId = event.campaign_id ?? "unknown";
  const { data: campaign } = await supabase
    .from("campaigns")
    .select("id, workspace_id, play_id")
    .eq("external_smartlead_id", externalId)
    .maybeSingle();

  if (!campaign) {
    return NextResponse.json({ ok: true, skipped: "campaign not found" });
  }

  let classification = "unknown";
  const replyBody = event.reply_body ?? "";
  if (replyBody.toLowerCase().includes("unsubscribe")) classification = "unsubscribe";
  else if (replyBody.toLowerCase().includes("looping")) classification = "referral";
  else if (replyBody.toLowerCase().includes("interested")) classification = "positive";

  const { data: prospect } = await supabase
    .from("prospects")
    .select("id")
    .eq("workspace_id", campaign.workspace_id)
    .eq("contact_email", event.lead_email ?? "")
    .maybeSingle();

  await supabase.from("replies").insert({
    workspace_id: campaign.workspace_id,
    campaign_id: campaign.id,
    prospect_id: prospect?.id,
    external_event_id: `${externalId}-${Date.now()}`,
    from_email: event.lead_email,
    subject: event.subject,
    body: replyBody,
    classification,
    raw_payload: body as Record<string, unknown>,
    classified_at: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
