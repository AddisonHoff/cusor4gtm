import { AppShell } from "@/components/outbound/app-shell";
import { Suspense } from "react";

export default function OutboundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8">{children}</div>
      }
    >
      <AppShell>{children}</AppShell>
    </Suspense>
  );
}
