import { connection } from "next/server";
import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export default async function IntegrationsSettingsPage() {
  await connection();
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const ctx = await getCurrentWorkspace(supabase, user.id);

  const { data: integrations } = ctx
    ? await supabase.from("integrations").select("*").eq("workspace_id", ctx.workspaceId)
    : { data: [] };

  const types = ["apollo", "smartlead", "hubspot", "gmail"] as const;

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-2xl font-semibold">Integrations</h1>
      <Link href="/onboarding" className="text-sm text-blue-400 hover:underline">
        Re-run setup wizard
      </Link>
      <ul className="space-y-3">
        {types.map((t) => {
          const row = integrations?.find((i) => i.type === t);
          return (
            <li key={t} className="rounded-lg border border-zinc-800 p-4 flex justify-between">
              <span className="capitalize font-medium">{t}</span>
              <span className={`text-sm ${row?.status === "connected" ? "text-green-400" : "text-zinc-500"}`}>
                {row?.status ?? "disconnected"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
