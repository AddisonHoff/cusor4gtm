import type { SupabaseClient } from "@supabase/supabase-js";

export async function getCurrentWorkspace(supabase: SupabaseClient, userId: string) {
  const { data: member } = await supabase
    .from("workspace_members")
    .select("workspace_id, role, workspaces(*)")
    .eq("user_id", userId)
    .limit(1)
    .single();

  if (!member?.workspaces) return null;
  const ws = Array.isArray(member.workspaces) ? member.workspaces[0] : member.workspaces;
  return { workspace: ws, workspaceId: member.workspace_id as string, role: member.role };
}

export async function getIntegrationCredentials(
  supabase: SupabaseClient,
  workspaceId: string,
  type: "apollo" | "smartlead"
): Promise<string | undefined> {
  const { data } = await supabase
    .from("integrations")
    .select("encrypted_credentials")
    .eq("workspace_id", workspaceId)
    .eq("type", type)
    .eq("status", "connected")
    .single();

  if (!data?.encrypted_credentials) return undefined;
  const key = process.env.INTEGRATION_ENCRYPTION_KEY;
  if (!key) return "mock";
  const { decryptCredentials } = await import("@cursor4outbound/integrations/crypto");
  try {
    const parsed = JSON.parse(decryptCredentials(data.encrypted_credentials, key)) as {
      api_key?: string;
    };
    return parsed.api_key;
  } catch {
    return undefined;
  }
}
