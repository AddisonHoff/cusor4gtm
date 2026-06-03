"use client";

import { createSupabaseBrowserClient } from "@/lib/outbound/supabase/client";
import Link from "next/link";
import { useState } from "react";

export default function WinConditionPage() {
  const [type, setType] = useState("meeting_booked");
  const [days, setDays] = useState(30);

  async function save() {
    const supabase = createSupabaseBrowserClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data: member } = await supabase
      .from("workspace_members")
      .select("workspace_id")
      .eq("user_id", user.id)
      .single();
    if (!member) return;
    await supabase
      .from("workspaces")
      .update({ win_condition_type: type, attribution_days: days })
      .eq("id", member.workspace_id);
  }

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-2xl font-semibold">Define win condition</h1>
      <select className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="meeting_booked">Qualified meeting booked</option>
        <option value="signup">Product signup</option>
        <option value="opportunity">Opportunity created</option>
        <option value="crm_stage">Custom CRM stage</option>
      </select>
      <div>
        <label className="text-sm text-zinc-400">Attribution window (days)</label>
        <input type="number" className="w-full mt-1 rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" value={days} onChange={(e) => setDays(Number(e.target.value))} />
      </div>
      <button type="button" onClick={save} className="rounded bg-amber-600 text-black px-4 py-2 text-sm font-medium">
        Save
      </button>
      <Link href="/workspace" className="block text-sm text-blue-400 hover:underline">
        Go to workspace →
      </Link>
    </div>
  );
}
