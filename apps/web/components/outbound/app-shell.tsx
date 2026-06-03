"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/workspace", label: "Workspace" },
  { href: "/plays", label: "Plays" },
  { href: "/inbox", label: "Inbox" },
  { href: "/learnings", label: "Learnings" },
  { href: "/settings/integrations", label: "Integrations" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      <aside className="w-56 border-r border-zinc-800 p-4 flex flex-col gap-1">
        <div className="mb-6 font-semibold tracking-tight text-lg">Cursor4Outbound</div>
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-md px-3 py-2 text-sm ${
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "bg-zinc-800 text-white"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
            }`}
          >
            {item.label}
          </Link>
        ))}
        <Link href="/onboarding" className="mt-auto text-xs text-zinc-500 hover:text-zinc-300 px-3">
          Setup wizard
        </Link>
      </aside>
      <main className="flex-1 overflow-auto p-8">{children}</main>
    </div>
  );
}
