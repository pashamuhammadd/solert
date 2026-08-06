# Tech Stack

## Application layer

- **Next.js 16** (App Router) — `apps/web`. Chosen for its integrated routing, server
  components, and first-class Vercel deployment story, minimizing infra work for the MVP
  dashboard.
- **React 19** — paired with Next.js 16.
- **TypeScript** everywhere — apps and packages alike, for shared type safety across the
  monorepo boundary (see `packages/shared`).
- **Tailwind CSS 4** — utility-first styling for `apps/web`, chosen for development speed and
  consistency without a separate design-system build step at this stage.

## Monorepo tooling

- **pnpm workspaces** — package manager and workspace linking (`workspace:*` protocol between
  internal packages).
- **Turborepo** — task orchestration (`build`, `dev`, `lint`, `typecheck`) with caching, so CI
  and local dev scale as more apps/packages are added.

## Backend / data

- **Node.js 20+** — runtime for `apps/bot` and `apps/api`.
- **Supabase** — managed Postgres + auth-ready backend-as-a-service, used via
  `packages/database`. Chosen over self-hosting Postgres to minimize MVP infrastructure
  overhead.

## Solana / chain data

- **Solana Web3.js** — core Solana RPC interaction library.
- **Helius RPC** — enhanced Solana RPC provider (webhooks, parsed transaction history, token
  metadata), used via `packages/blockchain` to avoid hand-rolling transaction parsing.

## Messaging

- **Telegram Bot API** — the sole notification/interaction channel for the MVP, via `apps/bot`.

## AI

- **OpenAI API** and **Claude API** — both supported as summarization providers behind a single
  interface in `packages/ai` (see `AiProvider` type), so the underlying model can be swapped or
  A/B tested without changing call sites.

## Tooling

- **ESLint 9 (flat config)** + **typescript-eslint** — linting, shared via
  `packages/config`.
- **Prettier** (with `prettier-plugin-tailwindcss`) — formatting.
- **pnpm** — package manager (see root `package.json` `packageManager` field for the pinned
  version).

## Why this stack

The stack prioritizes: (1) a fast path to a working MVP (managed services — Supabase, Helius —
over self-hosted infrastructure), (2) strong typing end-to-end (TypeScript + a shared types
package) to keep the bot, web app, and future API consistent as the codebase grows, and (3)
provider-agnostic boundaries (AI provider, RPC provider) so vendor choices made for the MVP don't
lock in the long-term architecture.
