import Link from "next/link";

export const dynamic = "force-dynamic";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export default async function PlayDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const ctx = await getCurrentWorkspace(supabase, user.id);

  const { data: play } = await supabase
    .from("plays")
    .select("*")
    .eq("id", id)
    .eq("workspace_id", ctx?.workspaceId ?? "")
    .single();

  if (!play) return <p>Play not found</p>;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/plays" className="text-sm text-zinc-500 hover:text-zinc-300">← Plays</Link>
        <h1 className="text-2xl font-semibold">{play.name}</h1>
      </div>
      <p className="text-zinc-400">{play.hypothesis}</p>
      {play.cost_estimate_usd && (
        <p className="text-sm">Estimated test cost: ${play.cost_estimate_usd}</p>
      )}
      <Link href={`/plays/${id}/leads`} className="inline-block rounded bg-white text-black px-4 py-2 text-sm font-medium">
        Review leads with evidence →
      </Link>
      <pre className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 text-xs overflow-x-auto text-zinc-300">
        {play.yaml_content ?? JSON.stringify(play.segment, null, 2)}
      </pre>
    </div>
  );
}
