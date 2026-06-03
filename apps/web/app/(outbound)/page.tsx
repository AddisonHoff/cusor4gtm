import { connection } from "next/server";
import { ApprovalCard } from "@/components/outbound/approval-card";
import { HomeSeedLink } from "@/components/outbound/home-seed-link";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";
import Link from "next/link";

export default async function HomePage() {
  await connection();
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const ctx = await getCurrentWorkspace(supabase, user.id);
  const workspaceId = ctx?.workspaceId;

  const { data: approvals } = workspaceId
    ? await supabase
        .from("approvals")
        .select("*")
        .eq("workspace_id", workspaceId)
        .eq("status", "pending")
        .limit(5)
    : { data: [] };

  let recommendation = {
    action: "continue",
    reason: "Connect integrations and seed a play to begin.",
  };
  if (workspaceId) {
    const { data: replies } = await supabase
      .from("replies")
      .select("classification")
      .eq("workspace_id", workspaceId);
    const positive = replies?.filter((r) => r.classification === "positive").length ?? 0;
    if (positive >= 2) {
      recommendation = {
        action: "scale",
        reason: "Strong positive reply concentration — scale Pharma Expansion from 50 → 150 prospects.",
      };
    } else if ((replies?.length ?? 0) > 0) {
      recommendation = {
        action: "narrow",
        reason: "Tighten segment to fill-finish / sterile process signals based on reply patterns.",
      };
    }
  }

  return (
    <div className="max-w-3xl space-y-8">
      <header>
        <h1 className="text-2xl font-semibold">Good morning</h1>
        <p className="text-zinc-400 mt-1">
          {approvals?.length ?? 0} decisions need your approval
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wide">Approval queue</h2>
        {approvals?.length ? (
          approvals.map((a) => (
            <ApprovalCard key={a.id} id={a.id} title={a.title} description={a.description} />
          ))
        ) : (
          <p className="text-sm text-zinc-500">
            No pending approvals.{" "}
            <Link href="/onboarding" className="text-blue-400 hover:underline">
              Complete setup
            </Link>{" "}
            or{" "}
            <HomeSeedLink />
          </p>
        )}
      </section>

      <section className="rounded-lg border border-zinc-800 p-4">
        <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wide mb-2">
          AI recommendation (one)
        </h2>
        <p className="font-medium capitalize">{recommendation.action}</p>
        <p className="text-sm text-zinc-400 mt-1">{recommendation.reason}</p>
        <Link href="/plays" className="inline-block mt-3 text-sm text-blue-400 hover:underline">
          Review plays →
        </Link>
      </section>
    </div>
  );
}
