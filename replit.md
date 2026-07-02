# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## HumanHacking.org (artifacts/humanhacking)

Wellness e-commerce storefront at root path `/`.

**Design**: Bright, clean (white/green), Medvi-inspired, Inter font, fully responsive.

**Sections**: Hero → Performance → Recovery → Longevity → Trust/Science → Testimonials → Email Capture → Footer

**Shopify**: `useShopifyProducts` hook — Storefront GraphQL API, biohacking collection query with all-products fallback, `/cart/{variantId}:1` checkout permalinks.
- Credentials: `VITE_SHOPIFY_STORE_DOMAIN` env var + `VITE_SHOPIFY_STOREFRONT_TOKEN` secret
- Note: token must be a **Storefront API public access token** (not admin/session token)

**Images**: AI-generated lifestyle images in `public/images/` — hero, 3 category heroes, 3 testimonial headshots.

## EdgeQuote (artifacts/edgequote)

HVAC proposal & energy report platform (Phase 1 MVP): rep auth + CRM +
equipment catalog + proposal wizard, and a public token-accessed proposal page
(`/p/:token`) with animated savings charts and accept/signature flow. Express 5
API + Vite React client in one package; needs `DATABASE_URL`. See
`artifacts/edgequote/README.md` for run/seed instructions.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
