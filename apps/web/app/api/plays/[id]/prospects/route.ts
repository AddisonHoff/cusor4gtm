import { NextResponse } from "next/server";
import * as apollo from "@cursor4outbound/integrations/apollo";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import {
  getCurrentWorkspace,
  getIntegrationCredentials,
} from "@/lib/outbound/workspace";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: playId } = await params;
  const url = new URL(req.url);
  const seed = url.searchParams.get("seed") === "true";

  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return NextResponse.json({ error: "No workspace" }, { status: 404 });

  const { data: play } = await supabase
    .from("plays")
    .select("*")
    .eq("id", playId)
    .eq("workspace_id", ctx.workspaceId)
    .single();

  if (!play) return NextResponse.json({ error: "Play not found" }, { status: 404 });

  if (seed) {
    const apolloKey = await getIntegrationCredentials(supabase, ctx.workspaceId, "apollo");
    const companies = await apollo.searchCompanies(
      { employee_count_min: 100, industries: ["pharmaceuticals", "manufacturing"] },
      apolloKey
    );
    const rows = [];
    for (const co of companies.slice(0, 17)) {
      const qual = await apollo.qualifyAccount({
        company_name: co.name,
        company_domain: co.domain,
        play_hypothesis: play.hypothesis ?? "",
        segment: (play.segment as Record<string, unknown>) ?? {},
      }, apolloKey);
      const contacts = await apollo.enrichContacts(co.domain, ["Automation", "Manufacturing"], apolloKey);
      for (const c of contacts.slice(0, 3)) {
        rows.push({
          workspace_id: ctx.workspaceId,
          play_id: playId,
          company_name: co.name,
          company_domain: co.domain,
          contact_name: c.name,
          contact_email: c.email,
          contact_title: c.title,
          trigger_signal: qual.trigger_signal,
          inclusion_reason: qual.inclusion_reason,
          evidence: qual.evidence,
          qualified: qual.qualified,
          confidence: qual.confidence,
          external_apollo_id: co.id,
        });
      }
    }
    if (rows.length) await supabase.from("prospects").insert(rows);
  }

  const { data: prospects } = await supabase
    .from("prospects")
    .select("*")
    .eq("play_id", playId)
    .eq("excluded", false)
    .order("created_at", { ascending: false });

  return NextResponse.json({ prospects: prospects ?? [] });
}
