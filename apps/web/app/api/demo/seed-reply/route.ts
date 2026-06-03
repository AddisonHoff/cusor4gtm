import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

/** Dev helper: seed a classified reply for inbox demo */
export async function POST() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return NextResponse.json({ error: "No workspace" }, { status: 404 });

  await supabase.from("replies").insert({
    workspace_id: ctx.workspaceId,
    from_email: "john@example.com",
    subject: "Re: automation",
    body: "Looping in Sarah, who owns automation for the new site.",
    classification: "referral",
    suggested_response:
      "Thanks, John. Sarah — we help robotics teams add dexterous handling in automated workflows. Worth a quick compare on the new facility?",
  });

  return NextResponse.json({ ok: true });
}
