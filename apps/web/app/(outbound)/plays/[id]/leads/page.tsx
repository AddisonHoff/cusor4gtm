import { connection } from "next/server";
import { EvidenceBullets } from "@/components/outbound/evidence-table";
import { SeedLeadsButton } from "@/components/outbound/seed-leads-button";
import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";
import type { ProspectEvidence } from "@cursor4outbound/db";

export default async function PlayLeadsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const ctx = await getCurrentWorkspace(supabase, user.id);

  const { data: play } = await supabase.from("plays").select("name").eq("id", id).single();
  const { data: prospects } = await supabase
    .from("prospects")
    .select("*")
    .eq("play_id", id)
    .eq("excluded", false)
    .limit(100);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link href={`/plays/${id}`} className="text-sm text-zinc-500">← {play?.name}</Link>
          <h1 className="text-2xl font-semibold mt-1">Lead list</h1>
        </div>
        <div className="flex gap-2">
          <SeedLeadsButton playId={id} />
          <a href={`/api/prospects/export?play_id=${id}`} className="text-sm text-blue-400 hover:underline py-2">
            Export CSV
          </a>
        </div>
      </div>
      <p className="text-sm text-zinc-500">{prospects?.length ?? 0} prospects — no opaque scores</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-zinc-500 border-b border-zinc-800">
              <th className="py-2 pr-4">Company</th>
              <th className="py-2 pr-4">Contact</th>
              <th className="py-2 pr-4">Trigger</th>
              <th className="py-2">Qualified because</th>
            </tr>
          </thead>
          <tbody>
            {prospects?.map((p) => (
              <tr key={p.id} className="border-b border-zinc-900 align-top">
                <td className="py-3 pr-4">
                  <div className="font-medium">{p.company_name}</div>
                  <div className="text-xs text-zinc-500">{p.company_domain}</div>
                </td>
                <td className="py-3 pr-4">
                  <div>{p.contact_name}</div>
                  <div className="text-xs text-zinc-500">{p.contact_email}</div>
                </td>
                <td className="py-3 pr-4 text-zinc-400">{p.trigger_signal}</td>
                <td className="py-3">
                  <EvidenceBullets evidence={(p.evidence as ProspectEvidence[]) ?? []} />
                  <div className="text-xs mt-1 text-zinc-500">Confidence: {p.confidence}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!prospects?.length && (
          <p className="text-zinc-500 py-8">Seed prospects to populate ~50 qualified leads.</p>
        )}
      </div>
    </div>
  );
}
