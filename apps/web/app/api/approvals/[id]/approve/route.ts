import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return NextResponse.json({ error: "No workspace" }, { status: 404 });

  const { data: approval, error } = await supabase
    .from("approvals")
    .update({
      status: "approved",
      approved_by: user.id,
      approved_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("workspace_id", ctx.workspaceId)
    .eq("status", "pending")
    .select()
    .single();

  if (error || !approval) {
    return NextResponse.json({ error: "Approval not found" }, { status: 404 });
  }

  await supabase.from("audit_log").insert({
    workspace_id: ctx.workspaceId,
    user_id: user.id,
    action: "approval.approved",
    entity_type: "approval",
    entity_id: id,
    metadata: { type: approval.type },
  });

  if (approval.type === "launch_campaign" && approval.campaign_id) {
    await supabase
      .from("campaigns")
      .update({ status: "approved", launched_at: new Date().toISOString() })
      .eq("id", approval.campaign_id);
  }

  return NextResponse.json({ approval });
}
