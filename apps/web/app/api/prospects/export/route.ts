import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export async function GET(req: Request) {
  const playId = new URL(req.url).searchParams.get("play_id");
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return NextResponse.json({ error: "No workspace" }, { status: 404 });

  let query = supabase.from("prospects").select("*").eq("workspace_id", ctx.workspaceId);
  if (playId) query = query.eq("play_id", playId);
  const { data } = await query;

  const header = "company_name,company_domain,contact_name,contact_email,contact_title,qualified,confidence,inclusion_reason\n";
  const rows = (data ?? []).map((p) =>
    [
      p.company_name,
      p.company_domain,
      p.contact_name,
      p.contact_email,
      p.contact_title,
      p.qualified,
      p.confidence,
      `"${(p.inclusion_reason ?? "").replace(/"/g, '""')}"`,
    ].join(",")
  );
  return new NextResponse(header + rows.join("\n"), {
    headers: { "Content-Type": "text/csv", "Content-Disposition": "attachment; filename=prospects.csv" },
  });
}
