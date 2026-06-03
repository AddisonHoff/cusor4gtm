"use client";

export function HomeSeedLink() {
  return (
    <button
      type="button"
      className="text-blue-400 hover:underline"
      onClick={async () => {
        await fetch("/api/plays/seed-demo", { method: "POST" });
        window.location.reload();
      }}
    >
      seed demo play
    </button>
  );
}
