import { connection } from "next/server";
import { SeedDemoButton } from "@/components/outbound/seed-demo-button";
import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export default async function PlaysPage() {
  await connection();
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const ctx = await getCurrentWorkspace(supabase, user.id);
  const { data: plays } = ctx
    ? await supabase.from("plays").select("*").eq("workspace_id", ctx.workspaceId).order("updated_at", { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Plays</h1>
        <SeedDemoButton />
      </div>
      <div className="space-y-3">
        {plays?.map((p) => (
          <Link
            key={p.id}
            href={`/plays/${p.id}`}
            className="block rounded-lg border border-zinc-800 p-4 hover:border-zinc-600"
          >
            <div className="flex justify-between">
              <span className="font-medium">{p.name}</span>
              <span className="text-xs text-zinc-500 capitalize">{p.status}</span>
            </div>
            {p.confidence && (
              <span className="text-xs text-zinc-400">Confidence: {p.confidence}</span>
            )}
            {p.recommendation && (
              <p className="text-sm text-zinc-500 mt-1">{p.recommendation}</p>
            )}
          </Link>
        ))}
        {!plays?.length && (
          <p className="text-zinc-500 text-sm">No plays yet — use workspace chat or seed demo.</p>
        )}
      </div>
    </div>
  );
}
