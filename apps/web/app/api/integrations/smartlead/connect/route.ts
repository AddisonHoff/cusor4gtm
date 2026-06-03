import { encryptCredentials } from "@cursor4outbound/integrations/crypto";
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export async function POST(req: Request) {
  const { api_key } = (await req.json()) as { api_key?: string };
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return NextResponse.json({ error: "No workspace" }, { status: 404 });

  const key = process.env.INTEGRATION_ENCRYPTION_KEY ?? "dev-only-key-32chars-minimum!!";
  const encrypted = encryptCredentials(
    JSON.stringify({ api_key: api_key ?? "mock" }),
    key
  );

  await supabase.from("integrations").upsert({
    workspace_id: ctx.workspaceId,
    type: "smartlead",
    status: "connected",
    encrypted_credentials: encrypted,
    last_synced_at: new Date().toISOString(),
  }, { onConflict: "workspace_id,type" });

  return NextResponse.json({ ok: true, status: "connected" });
}
