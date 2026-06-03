# Cursor4Outbound

Multi-tenant outbound autoresearch harness — connect Apollo + Smartlead, build data-backed **Plays**, qualify leads with visible evidence, approve launches, classify replies, and get one recommended next experiment.

Product spec: [Cursor4Email.md](./Cursor4Email.md)

## Monorepo layout

```
apps/web/                 Next.js 16 + AI SDK (forked from vercel/ai-chatbot shell)
packages/db/              Supabase migrations, RLS, scoring helpers
packages/integrations/    Apollo, Smartlead, HubSpot stub + credential encryption
packages/agent/           Claude Managed Agents adapter + tool router (mock fallback)
```

## Prerequisites

- Node 20+
- pnpm 9+
- [Supabase CLI](https://supabase.com/docs/guides/cli) (local or hosted project)

## Quick start

1. **Install dependencies**

```bash
pnpm install
```

2. **Environment**

```bash
cp .env.example apps/web/.env.local
# Fill: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
# Optional: ANTHROPIC_API_KEY, INTEGRATION_ENCRYPTION_KEY, APOLLO_API_KEY, SMARTLEAD_API_KEY
```

3. **Database**

```bash
cd packages/db
supabase start   # or link hosted project: supabase link
supabase db push
```

Auth signup trigger creates `organizations` + `workspaces` + `workspace_members` automatically.

4. **Run web app**

```bash
pnpm dev
```

Open http://localhost:3000 → Sign up → `/onboarding` (connect Apollo/Smartlead with `mock` keys) → workspace chat.

## Golden path (demo without live APIs)

1. Sign up at `/signup`
2. `/onboarding` — Connect Apollo + Smartlead (use `mock` as API key)
3. Import website + product description
4. `/onboarding/win-condition` — save meeting_booked
5. Home → **seed demo play** or Plays → **Seed demo plays**
6. Open play → **Review leads** → **Generate ~50 prospects**
7. Home → **Approve** launch campaign
8. `POST /api/demo/seed-reply` (or Smartlead webhook) for inbox
9. Home shows one AI recommendation

## API routes

| Route | Purpose |
|-------|---------|
| `POST /api/agent/session` | Create/resume Managed Agent session |
| `POST /api/agent/stream` | Stream agent events (AI SDK) |
| `POST /api/approvals/[id]/approve` | Unlock gated tools (e.g. launch) |
| `POST /api/webhooks/smartlead` | Reply/bounce ingestion |
| `POST /api/integrations/apollo/connect` | Store encrypted Apollo key |
| `POST /api/integrations/smartlead/connect` | Store encrypted Smartlead key |
| `GET /api/plays/[id]/prospects?seed=true` | Seed/list prospects with evidence |
| `GET /api/experiments/recommend` | Weighted score + next action |

## Environment variables

See [.env.example](./.env.example).

| Variable | Required | Notes |
|----------|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Webhooks only |
| `INTEGRATION_ENCRYPTION_KEY` | Prod | 32+ chars; dev fallback in code |
| `ANTHROPIC_API_KEY` | No | Mock agent without it |
| `APOLLO_API_KEY` | No | Mock search/enrich |
| `SMARTLEAD_API_KEY` | No | Mock campaigns |
| `SMARTLEAD_WEBHOOK_SECRET` | No | HMAC verify when set |
| `SENTRY_DSN` / `NEXT_PUBLIC_POSTHOG_KEY` | No | Log stubs when set |

## Tests

```bash
pnpm --filter @cursor4outbound/integrations test
```

## Deferred (per MVP plan)

- Clay, Instantly, LangGraph primary runtime
- Stripe billing (schema: `organizations.stripe_customer_id` only)
- HubSpot outcomes (stub in `packages/integrations/src/hubspot`)
- Full Managed Agents API (adapter falls back to local tool stream)
- Playwright e2e golden path
- Supabase Storage sync for play YAML artifacts

## License

See [apps/web/LICENSE](./apps/web/LICENSE) (from Vercel ai-chatbot fork).
