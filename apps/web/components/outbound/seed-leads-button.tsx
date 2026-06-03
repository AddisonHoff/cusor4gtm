"use client";

export function SeedLeadsButton({ playId }: { playId: string }) {
  return (
    <button
      type="button"
      className="rounded bg-white text-black px-4 py-2 text-sm font-medium"
      onClick={async () => {
        await fetch(`/api/plays/${playId}/prospects?seed=true`);
        window.location.reload();
      }}
    >
      Generate ~50 prospects
    </button>
  );
}
