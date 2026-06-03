"use client";

import { useState } from "react";
import Link from "next/link";

export default function OnboardingPage() {
  const [url, setUrl] = useState("");
  const [product, setProduct] = useState("");
  const [apolloKey, setApolloKey] = useState("mock");
  const [smartleadKey, setSmartleadKey] = useState("mock");
  const [status, setStatus] = useState("");

  async function connectApollo() {
    await fetch("/api/integrations/apollo/connect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: apolloKey }),
    });
    setStatus("Apollo connected");
  }

  async function connectSmartlead() {
    await fetch("/api/integrations/smartlead/connect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: smartleadKey }),
    });
    setStatus("Smartlead connected");
  }

  async function ingestWebsite() {
    const res = await fetch("/api/onboarding/ingest-website", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, product_description: product }),
    });
    if (res.ok) setStatus("Company context saved");
  }

  return (
    <div className="max-w-lg space-y-8">
      <h1 className="text-2xl font-semibold">Set up your outbound engine</h1>
      {status && <p className="text-sm text-green-400">{status}</p>}

      <section className="space-y-3">
        <h2 className="text-sm text-zinc-500 uppercase">Integrations</h2>
        <div className="space-y-2">
          <label className="text-sm">Apollo API key (mock OK)</label>
          <input className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" value={apolloKey} onChange={(e) => setApolloKey(e.target.value)} />
          <button type="button" onClick={connectApollo} className="rounded bg-zinc-100 text-black px-4 py-2 text-sm">Connect Apollo</button>
        </div>
        <div className="space-y-2">
          <label className="text-sm">Smartlead API key (mock OK)</label>
          <input className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" value={smartleadKey} onChange={(e) => setSmartleadKey(e.target.value)} />
          <button type="button" onClick={connectSmartlead} className="rounded bg-zinc-100 text-black px-4 py-2 text-sm">Connect Smartlead</button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm text-zinc-500 uppercase">Company context</h2>
        <input className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm" placeholder="https://yourcompany.com" value={url} onChange={(e) => setUrl(e.target.value)} />
        <textarea className="w-full rounded bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm min-h-[100px]" placeholder="What do you sell?" value={product} onChange={(e) => setProduct(e.target.value)} />
        <button type="button" onClick={ingestWebsite} className="rounded bg-zinc-100 text-black px-4 py-2 text-sm">Import website</button>
      </section>

      <Link href="/onboarding/win-condition" className="inline-block rounded bg-amber-600 text-black px-4 py-2 text-sm font-medium">
        Continue → Win condition
      </Link>
    </div>
  );
}
