import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export async function POST() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return NextResponse.json({ error: "No workspace" }, { status: 404 });

  const yaml = `hypothesis: |
  Pharmaceutical companies announcing new manufacturing capacity are making automation decisions before go-live.
segment:
  geography: US
  industries: [pharmaceuticals, biotechnology]
  signal: facility_expansion
  signal_recency_days: 180
persona_priority:
  - VP Automation
  - Director of Manufacturing Engineering
trial:
  accounts: 50
  variants: 2
`;

  const { data: play } = await supabase.from("plays").upsert({
    workspace_id: ctx.workspaceId,
    slug: "pharma-facility-expansion",
    name: "Pharma Facility Expansion",
    status: "ready",
    hypothesis: "Companies announcing new manufacturing capacity need automation tooling decisions pre go-live.",
    segment: { geography: "US", signal: "facility_expansion" },
    yaml_content: yaml,
    confidence: "high",
    cost_estimate_usd: 31,
    account_count_estimate: 312,
    recommendation: "Launch 50-prospect test after lead review",
  }, { onConflict: "workspace_id,slug" }).select().single();

  await supabase.from("approvals").insert({
    workspace_id: ctx.workspaceId,
    type: "launch_campaign",
    title: "Launch Pharma Expansion test (50 prospects)",
    description: "Bounded Smartlead test — 50 prospects, 2 variants",
    payload: { play_id: play?.id, trial_size: 50 },
    play_id: play?.id,
  });

  const { data: weakPlay } = await supabase.from("plays").upsert({
    workspace_id: ctx.workspaceId,
    slug: "generic-manufacturing",
    name: "Generic Manufacturing",
    status: "draft",
    hypothesis: "All US manufacturers",
    segment: { geography: "US" },
    confidence: "low",
    recommendation: "Refused — ICP too broad, weak trigger",
  }, { onConflict: "workspace_id,slug" }).select().single();

  if (play?.id) {
    await supabase.from("experiments").insert({
      workspace_id: ctx.workspaceId,
      play_id: play.id,
      name: "Pharma Expansion — trial 1",
      status: "running",
      trial_size: 50,
      variable_changed: "message.first_line",
      proposed_diff: {
        from: "Generic operational efficiency opener",
        to: "Reference specific facility expansion + one handling task",
      },
      recommendation: "Await reply data — then propose single-variable narrow",
    });
  }

  return NextResponse.json({ play, weakPlay });
}
