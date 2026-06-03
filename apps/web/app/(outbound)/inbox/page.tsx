import { connection } from "next/server";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export default async function InboxPage() {
  await connection();
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const ctx = await getCurrentWorkspace(supabase, user.id);

  const { data: replies } = ctx
    ? await supabase
        .from("replies")
        .select("*, prospects(company_name, contact_name)")
        .eq("workspace_id", ctx.workspaceId)
        .order("received_at", { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-semibold">Inbox</h1>
      <p className="text-sm text-zinc-500">AI classifies replies — drafts only, no auto-send on high-stakes.</p>
      <div className="space-y-4">
        {replies?.map((r) => (
          <div key={r.id} className="rounded-lg border border-zinc-800 p-4">
            <div className="flex justify-between text-xs text-zinc-500">
              <span className="capitalize text-amber-400">{r.classification}</span>
              <span>{r.from_email}</span>
            </div>
            <p className="mt-2 text-sm">{r.body?.slice(0, 300)}</p>
            {r.suggested_response && (
              <div className="mt-3 rounded bg-zinc-900 p-3 text-sm text-zinc-400">
                <span className="text-zinc-500 block text-xs mb-1">Suggested response</span>
                {r.suggested_response}
              </div>
            )}
          </div>
        ))}
        {!replies?.length && (
          <p className="text-zinc-500 text-sm">
            No replies yet. Send a test webhook or launch a campaign after approval.
          </p>
        )}
      </div>
    </div>
  );
}
