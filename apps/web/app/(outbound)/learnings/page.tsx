import { connection } from "next/server";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export default async function LearningsPage() {
  await connection();
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const ctx = await getCurrentWorkspace(supabase, user.id);

  const { data: artifacts } = ctx
    ? await supabase
        .from("company_context")
        .select("*")
        .eq("workspace_id", ctx.workspaceId)
        .eq("artifact_type", "learnings")
    : { data: [] };

  const defaultLearnings = `## Validated
- Facility-expansion signals outperform generic company-fit targeting
- Directors of Automation outperform innovation leaders

## Rejected
- Generic "robotics initiative" signals are too weak`;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-semibold">Learnings</h1>
      <p className="text-sm text-zinc-500">Append-only institutional memory from experiments.</p>
      <pre className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-300 whitespace-pre-wrap">
        {artifacts?.[0]?.content_markdown ?? defaultLearnings}
      </pre>
    </div>
  );
}
