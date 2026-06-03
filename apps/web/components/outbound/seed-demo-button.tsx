"use client";

export function SeedDemoButton() {
  return (
    <button
      type="button"
      className="text-sm rounded bg-zinc-800 px-3 py-1.5 hover:bg-zinc-700"
      onClick={async () => {
        await fetch("/api/plays/seed-demo", { method: "POST" });
        window.location.reload();
      }}
    >
      Seed demo plays
    </button>
  );
}
