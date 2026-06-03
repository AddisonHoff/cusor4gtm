"use client";

import { useState } from "react";

export function ApprovalCard({
  id,
  title,
  description,
  onApproved,
}: {
  id: string;
  title: string;
  description?: string | null;
  onApproved?: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function approve() {
    setLoading(true);
    const res = await fetch(`/api/approvals/${id}/approve`, { method: "POST" });
    setLoading(false);
    if (res.ok) {
      setDone(true);
      onApproved?.();
    }
  }

  return (
    <div className="rounded-lg border border-amber-900/50 bg-amber-950/30 p-4">
      <div className="text-sm font-medium text-amber-200">{title}</div>
      {description && <p className="mt-1 text-sm text-zinc-400">{description}</p>}
      <button
        type="button"
        onClick={approve}
        disabled={loading || done}
        className="mt-3 rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-black hover:bg-amber-500 disabled:opacity-50"
      >
        {done ? "Approved" : loading ? "Approving…" : "Approve"}
      </button>
    </div>
  );
}
