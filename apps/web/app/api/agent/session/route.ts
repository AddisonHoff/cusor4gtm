import { createManagedAgentSession } from "@cursor4outbound/agent";
import { NextResponse } from "next/server";
import { checkAgentRateLimit } from "@/lib/outbound/rate-limit";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export async function POST() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return NextResponse.json({ error: "No workspace" }, { status: 404 });

  const rate = checkAgentRateLimit(ctx.workspaceId);
  if (!rate.ok) {
    return NextResponse.json(
      { error: "Rate limit exceeded", retryAfter: rate.retryAfter },
      { status: 429 }
    );
  }

  const session = await createManagedAgentSession({
    apiKey: process.env.ANTHROPIC_API_KEY ?? "mock",
    workspaceId: ctx.workspaceId,
    userId: user.id,
    contextSummary: ctx.workspace.product_summary ?? undefined,
  });

  await supabase.from("agent_sessions").upsert({
    workspace_id: ctx.workspaceId,
    user_id: user.id,
    claude_session_id: session.sessionId,
    status: "active",
    last_activity_at: new Date().toISOString(),
  }, { onConflict: "workspace_id,user_id" });

  return NextResponse.json({ sessionId: session.sessionId, isMock: session.isMock });
}
