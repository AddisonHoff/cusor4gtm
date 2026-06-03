"use client";

import { WorkspaceChat } from "@/components/outbound/workspace-chat";
import { useEffect } from "react";

export default function WorkspacePage() {
  useEffect(() => {
    fetch("/api/agent/session", { method: "POST" }).catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Outbound Workspace</h1>
      <p className="text-zinc-400 text-sm mb-6">
        Ideate with the agent — plays, qualification, and experiments.
      </p>
      <WorkspaceChat />
    </div>
  );
}
