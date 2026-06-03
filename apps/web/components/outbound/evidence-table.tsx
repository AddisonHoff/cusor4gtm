import type { ProspectEvidence } from "@cursor4outbound/db";

export function EvidenceBullets({ evidence }: { evidence: ProspectEvidence[] }) {
  if (!evidence?.length) return <span className="text-zinc-500 text-xs">No evidence</span>;
  return (
    <ul className="text-xs text-zinc-400 space-y-1 list-disc pl-4">
      {evidence.map((e, i) => (
        <li key={i}>
          <span className="text-zinc-300">{e.label}:</span> {e.detail}
          {e.source_url && (
            <a href={e.source_url} className="ml-1 text-blue-400 hover:underline" target="_blank" rel="noreferrer">
              source
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
