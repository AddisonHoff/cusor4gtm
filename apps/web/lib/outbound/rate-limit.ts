const sessionCounts = new Map<string, { count: number; resetAt: number }>();

const LIMIT = 30;
const WINDOW_MS = 60_000;

export function checkAgentRateLimit(workspaceId: string): { ok: boolean; retryAfter?: number } {
  const now = Date.now();
  const entry = sessionCounts.get(workspaceId);
  if (!entry || now > entry.resetAt) {
    sessionCounts.set(workspaceId, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true };
  }
  if (entry.count >= LIMIT) {
    return { ok: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { ok: true };
}
