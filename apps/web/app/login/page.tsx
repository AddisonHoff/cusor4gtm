"use client";

import { createSupabaseBrowserClient } from "@/lib/outbound/supabase/client";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) setError(err.message);
    else window.location.href = "/";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100 p-4">
      <form onSubmit={signIn} className="w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold">Sign in</h1>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <input type="email" required className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" required className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="w-full rounded bg-white text-black py-2 text-sm font-medium">Sign in</button>
        <Link href="/signup" className="block text-center text-sm text-zinc-400 hover:text-zinc-200">Create account</Link>
      </form>
    </div>
  );
}
