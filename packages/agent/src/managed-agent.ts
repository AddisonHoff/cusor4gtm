import {
  AGENT_DEFINITION_ID,
  MANAGED_AGENTS_API_VERSION,
  SYSTEM_PROMPT,
} from "./definition";
import { executeTool, type ToolName, toolDefinitions } from "./tools";

export interface CreateSessionOptions {
  apiKey: string;
  workspaceId: string;
  userId: string;
  contextSummary?: string;
}

export interface ManagedAgentSession {
  sessionId: string;
  isMock: boolean;
}

/** Claude Managed Agents adapter — falls back to local tool router when API unavailable */
export async function createManagedAgentSession(
  options: CreateSessionOptions
): Promise<ManagedAgentSession> {
  const useMock =
    !options.apiKey ||
    options.apiKey === "mock" ||
    process.env.USE_MOCK_AGENT === "true";

  if (useMock) {
    return {
      sessionId: `mock-session-${options.workspaceId}-${options.userId}`,
      isMock: true,
    };
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/managed_agents/sessions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": options.apiKey,
        "anthropic-version": MANAGED_AGENTS_API_VERSION,
        "anthropic-beta": MANAGED_AGENTS_API_VERSION,
      },
      body: JSON.stringify({
        agent_definition_id: AGENT_DEFINITION_ID,
        metadata: { workspace_id: options.workspaceId, user_id: options.userId },
        system: SYSTEM_PROMPT,
        context: options.contextSummary,
      }),
    });
    if (!res.ok) {
      return {
        sessionId: `mock-session-${options.workspaceId}-${options.userId}`,
        isMock: true,
      };
    }
    const data = (await res.json()) as { id?: string };
    return { sessionId: data.id ?? `session-${Date.now()}`, isMock: false };
  } catch {
    return {
      sessionId: `mock-session-${options.workspaceId}-${options.userId}`,
      isMock: true,
    };
  }
}

export interface StreamChunk {
  type: "text" | "tool_call" | "tool_result" | "approval_required" | "done";
  content?: string;
  toolName?: string;
  toolCallId?: string;
  args?: Record<string, unknown>;
  result?: unknown;
}

export async function* streamAgentResponse(
  sessionId: string,
  message: string,
  ctx: Parameters<typeof executeTool>[2]
): AsyncGenerator<StreamChunk> {
  const isMock = sessionId.startsWith("mock-session");

  if (!isMock) {
    yield { type: "text", content: "Managed Agent session active. " };
  }

  yield {
    type: "text",
    content: `Processing: "${message.slice(0, 120)}${message.length > 120 ? "..." : ""}"\n\n`,
  };

  const lower = message.toLowerCase();
  if (lower.includes("find") || lower.includes("search") || lower.includes("manufacturing")) {
    yield { type: "tool_call", toolName: "apollo_search_companies", toolCallId: "tc-1", args: { employee_count_min: 100, industries: ["pharmaceuticals", "manufacturing"] } };
    const companies = await executeTool("apollo_search_companies", { employee_count_min: 100 }, ctx);
    yield { type: "tool_result", toolCallId: "tc-1", result: companies };

    yield { type: "tool_call", toolName: "draft_play", toolCallId: "tc-2", args: {
      name: "Pharma Facility Expansion",
      hypothesis: "Companies announcing new manufacturing capacity are making automation decisions before go-live.",
      segment: { geography: "US", signal: "facility_expansion", recency_days: 180 },
      persona_priority: ["VP Automation", "Director of Manufacturing Engineering"],
      trial_accounts: 50,
    }};
    const play = await executeTool("draft_play", {
      name: "Pharma Facility Expansion",
      hypothesis: "Companies announcing new manufacturing capacity are making automation decisions before go-live.",
      segment: { geography: "US" },
      persona_priority: ["VP Automation"],
      trial_accounts: 50,
    }, ctx);
    yield { type: "tool_result", toolCallId: "tc-2", result: play };

    yield {
      type: "text",
      content: "\n\n**Recommended play:** Pharma Facility Expansion — ~50 account test, ~$28 enrichment estimate. Review leads and approve launch when ready.\n",
    };
  } else if (lower.includes("launch")) {
    yield {
      type: "approval_required",
      toolName: "launch_campaign",
      toolCallId: "tc-launch",
      args: { campaign_id: "pending", approval_id: "required" },
    };
    yield {
      type: "text",
      content: "\n\nLaunch requires approval. Use the approval card on Home to enable `launch_campaign`.\n",
    };
  } else {
    yield {
      type: "text",
      content: "\n\nI can help you: search accounts (Apollo), draft plays, qualify leads with evidence, draft Smartlead campaigns, and propose single-variable experiments.\n",
    };
  }

  yield { type: "done" };
}

export { toolDefinitions, SYSTEM_PROMPT, AGENT_DEFINITION_ID };
