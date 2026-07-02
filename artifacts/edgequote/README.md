# EdgeQuote — HVAC Proposal & Energy Report Platform

Phase 1 MVP: rep auth, customer CRM with notes, equipment catalog, a 5-step
proposal builder wizard, and a public token-accessed proposal page with
animated savings charts and an accept/signature flow, plus proposal view
tracking.

## Stack

- **Client:** React + Vite, Tailwind CSS v4, Recharts, Framer Motion, wouter,
  TanStack Query (`src/`)
- **Server:** Express 5 + Drizzle ORM + PostgreSQL, cookie sessions stored in
  Postgres (`server/`)
- **Shared:** Drizzle schema and proposal JSONB types + savings math (`shared/`)

## Running

Requires `DATABASE_URL` pointing at a Postgres database. Optional env:
`SESSION_SECRET`, `PORT` (default 8080), `INSECURE_COOKIES=1` for non-HTTPS
production testing.

```sh
pnpm --filter @workspace/edgequote run db:push   # create tables
pnpm --filter @workspace/edgequote run db:seed   # demo rep, customers, catalog, 1 sent proposal
pnpm --filter @workspace/edgequote run build     # vite build → dist/public
pnpm --filter @workspace/edgequote run start     # serve API + built client on :8080
```

For client development with hot reload, run the API (`pnpm run dev`) and the
Vite dev server (`pnpm run dev:client`, proxies `/api` to :8080) side by side.

## Demo data

Seeding creates rep login `demo@edgequote.app` / `demo1234` and a sent sample
proposal at `/p/demo-sarah-proposal`. On an empty database (no seed), the login
screen offers a one-time "create the owner account" flow.

## Key routes

| Route | Page |
|---|---|
| `/` | Dashboard (pipeline counts, recent proposal views) |
| `/customers`, `/customers/:id` | CRM list, detail with notes/proposals/activity |
| `/proposals`, `/proposals/new`, `/proposals/:id/edit` | Proposal list + wizard |
| `/p/:token` | Public customer-facing proposal (no auth) |
| `/equipment` | Equipment catalog CRUD |
| `/settings` | Company branding, contact info, disclaimer |

## Savings model (v1)

- Cooling: `annual_cooling_cost × (1 − current_SEER / new_SEER2)`
- Heating: `annual_heating_cost × (1 − current_AFUE / new_AFUE)`
- Heat pump conversions: heating cost × `(1 − 1/COP)` with a rep-adjustable
  COP multiplier.
- The bill is split heating/cooling by a rep-controlled slider; every computed
  number is a labeled estimate with a configurable disclaimer in the footer.
