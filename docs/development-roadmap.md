# Development Roadmap

This is the contributor-facing, technical phase plan. For the grant-facing milestone view (with
dates/deliverables framed for reviewers), see
[`grant-agentic-engineering/milestones.md`](../grant-agentic-engineering/milestones.md).

## Phase 1 — Project Foundation (current)

Monorepo initialized, folder structure and workspace boundaries established, documentation
written, tooling (TypeScript, ESLint, Prettier, Turborepo) configured. No business logic.

**Explicitly out of scope for this phase:** Telegram bot commands, wallet tracking, database
schema, authentication, dashboard UI, AI integration, RPC integration, webhooks.

## Phase 2 — Data Layer & Chain Integration

- Design and migrate the Supabase schema (wallets, transactions, notifications) in
  `packages/database`.
- Implement `packages/blockchain`: Helius RPC client, SOL/SPL transfer detection, token metadata
  resolution.
- Implement `createDatabaseClient` and initial repository functions.

## Phase 3 — Telegram Bot MVP

- Implement `apps/bot`: bot registration, `/track` / `/untrack` / `/wallets` commands.
- Wire wallet monitoring (Phase 2's `packages/blockchain`) to Telegram notification delivery.
- Ship the four MVP notification-path features: track wallets, monitor SOL transfers, monitor SPL
  transfers, send instant notifications.

## Phase 4 — AI Layer

- Implement `packages/ai`: transaction summarization (OpenAI/Claude), spam/suspicious-token
  detection heuristics.
- Wire AI summaries into bot notifications.
- Implement daily wallet activity summaries.

## Phase 5 — Web Dashboard

- Build authenticated dashboard in `apps/web` on top of the Phase 2 data layer.
- Wallet management UI, activity history, notification preferences.

## Phase 6+ — Future Features

Per the project roadmap: whale wallet tracking, smart money tracking, token price alerts, DEX
swap detection, portfolio analytics, REST API (`apps/api` graduates from scaffold), multi-chain
support.

## Ground rules across all phases

- A phase's features are considered "done" when they're implemented, documented (README +
  relevant `docs/` update), and pass `pnpm lint && pnpm typecheck`.
- No phase reaches into a later phase's scope opportunistically — see `grant-agentic-engineering/`
  for why scope discipline matters for this project's grant milestones.
