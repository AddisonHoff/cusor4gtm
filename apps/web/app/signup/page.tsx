"use client";

import { createSupabaseBrowserClient } from "@/lib/outbound/supabase/client";
import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  async function signUp(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    const { error: err } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { company_name: company, company_url: url },
      },
    });
    if (err) setError(err.message);
    else window.location.href = "/onboarding";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100 p-4">
      <form onSubmit={signUp} className="w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold">Create workspace</h1>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <input className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" placeholder="Company name" value={company} onChange={(e) => setCompany(e.target.value)} />
        <input className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" placeholder="Company URL" value={url} onChange={(e) => setUrl(e.target.value)} />
        <input type="email" required className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" required minLength={8} className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="w-full rounded bg-white text-black py-2 text-sm font-medium">Sign up</button>
        <Link href="/login" className="block text-center text-sm text-zinc-400">Sign in</Link>
      </form>
    </div>
  );
}
