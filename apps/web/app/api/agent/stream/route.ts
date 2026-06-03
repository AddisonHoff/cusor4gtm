import { streamAgentResponse } from "@cursor4outbound/agent";
import { createUIMessageStream, createUIMessageStreamResponse } from "ai";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import {
  getCurrentWorkspace,
  getIntegrationCredentials,
} from "@/lib/outbound/workspace";

export async function POST(req: Request) {
  const { message } = (await req.json()) as { message: string };
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return new Response("No workspace", { status: 404 });

  const { data: sessionRow } = await supabase
    .from("agent_sessions")
    .select("claude_session_id")
    .eq("workspace_id", ctx.workspaceId)
    .eq("user_id", user.id)
    .single();

  const sessionId = sessionRow?.claude_session_id ?? `mock-session-${ctx.workspaceId}-${user.id}`;
  const apolloKey = await getIntegrationCredentials(supabase, ctx.workspaceId, "apollo");
  const smartleadKey = await getIntegrationCredentials(supabase, ctx.workspaceId, "smartlead");

  const { data: pendingLaunch } = await supabase
    .from("approvals")
    .select("id")
    .eq("workspace_id", ctx.workspaceId)
    .eq("type", "launch_campaign")
    .eq("status", "approved")
    .limit(1);

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      for await (const chunk of streamAgentResponse(sessionId, message, {
        apolloApiKey: apolloKey,
        smartleadApiKey: smartleadKey,
        hasLaunchApproval: (pendingLaunch?.length ?? 0) > 0,
      })) {
        if (chunk.type === "text" && chunk.content) {
          writer.write({ type: "text-delta", delta: chunk.content, id: "assistant" });
        }
        if (chunk.type === "tool_call") {
          writer.write({
            type: "tool-input-available",
            toolCallId: chunk.toolCallId ?? "tc",
            toolName: chunk.toolName ?? "tool",
            input: chunk.args ?? {},
          });
        }
        if (chunk.type === "tool_result") {
          writer.write({
            type: "tool-output-available",
            toolCallId: chunk.toolCallId ?? "tc",
            output: chunk.result,
          });
        }
        if (chunk.type === "approval_required") {
          writer.write({
            type: "data-approval",
            data: {
              toolName: chunk.toolName,
              args: chunk.args,
              message: "Human approval required before launch.",
            },
          });
        }
      }
    },
  });

  return createUIMessageStreamResponse({ stream });
}
