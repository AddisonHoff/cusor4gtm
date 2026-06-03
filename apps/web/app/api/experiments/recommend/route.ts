import {
  computeExperimentScore,
  recommendNextAction,
} from "@cursor4outbound/db";
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return NextResponse.json({ error: "No workspace" }, { status: 404 });

  const { data: replies } = await supabase
    .from("replies")
    .select("classification")
    .eq("workspace_id", ctx.workspaceId);

  const positive = replies?.filter((r) => r.classification === "positive").length ?? 0;
  const total = replies?.length ?? 1;
  const rate = positive / Math.max(total, 1);

  const metrics = {
    positive_replies: positive,
    meetings: 0,
    referrals: replies?.filter((r) => r.classification === "referral").length ?? 0,
    bounces: 0,
    unsubscribes: replies?.filter((r) => r.classification === "unsubscribe").length ?? 0,
    enrichment_cost_usd: 28,
  };

  const score = computeExperimentScore(metrics);
  const rec = recommendNextAction(score, null, rate);

  const { data: experiment } = await supabase
    .from("experiments")
    .select("*, plays(name)")
    .eq("workspace_id", ctx.workspaceId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  return NextResponse.json({
    score,
    positiveReplyRate: rate,
    recommendation: rec,
    proposedChange: experiment?.proposed_diff ?? {
      variable_changed: "segment.required_signal",
      diff: "Require fill-finish or sterile process language in expansion announcements",
      expected_effect: "Smaller list, higher specificity",
    },
  });
}
