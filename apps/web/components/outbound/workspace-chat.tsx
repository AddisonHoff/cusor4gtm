"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";

export function WorkspaceChat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/agent/stream",
    }),
  });

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col rounded-lg border border-zinc-800">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <p className="text-zinc-500 text-sm">
            Try: &quot;Find manufacturing companies with recent facility expansions and propose a play&quot;
          </p>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`text-sm ${m.role === "user" ? "text-zinc-300" : "text-zinc-100"}`}
          >
            <span className="font-medium text-zinc-500">{m.role}: </span>
            {m.parts?.map((part, i) => {
              if (part.type === "text") return <span key={i}>{part.text}</span>;
              if (part.type === "tool-input-available") {
                return (
                  <pre key={i} className="mt-2 rounded bg-zinc-900 p-2 text-xs overflow-x-auto">
                    Tool: {part.toolName}
                  </pre>
                );
              }
              return null;
            })}
          </div>
        ))}
      </div>
      <form
        className="border-t border-zinc-800 p-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input
          className="flex-1 rounded-md bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask the outbound strategist…"
        />
        <button
          type="submit"
          disabled={status === "streaming"}
          className="rounded-md bg-white text-black px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
