import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/outbound/supabase/server";
import { getCurrentWorkspace } from "@/lib/outbound/workspace";

export async function POST(req: Request) {
  const { url, product_description } = (await req.json()) as {
    url?: string;
    product_description?: string;
  };
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ctx = await getCurrentWorkspace(supabase, user.id);
  if (!ctx) return NextResponse.json({ error: "No workspace" }, { status: 404 });

  const summary = product_description ?? `Product from ${url ?? ctx.workspace.company_url}`;
  await supabase
    .from("workspaces")
    .update({ company_url: url, product_summary: summary })
    .eq("id", ctx.workspaceId);

  const markdown = `# Product\n\n${summary}\n\n## Likely buyers\n- VP Automation\n- Director of Manufacturing Engineering\n`;
  await supabase.from("company_context").upsert({
    workspace_id: ctx.workspaceId,
    artifact_type: "product",
    version: 1,
    title: "Product Summary",
    content_json: { url, summary, personas: ["VP Automation", "Director of Manufacturing"] },
    content_markdown: markdown,
  }, { onConflict: "workspace_id,artifact_type,version" });

  return NextResponse.json({ ok: true, summary, markdown });
}
