# Architecture (Grant Summary)

This is a condensed, reviewer-facing summary. The authoritative, contributor-facing architecture
documentation lives in [`../docs/architecture.md`](../docs/architecture.md) and
[`../docs/system-overview.md`](../docs/system-overview.md) — refer to those for full detail.

## In one paragraph

Solert is a pnpm/Turborepo monorepo separating three deployables (`apps/web` dashboard,
`apps/bot` Telegram worker, `apps/api` future public API) from five internal packages
(`packages/ai`, `packages/blockchain`, `packages/database`, `packages/shared`,
`packages/config`). Apps depend on packages; packages never depend on apps or each other except
through `packages/shared`. This lets the AI summarization logic, the Solana chain-monitoring
logic, and the Supabase data-access logic each evolve, get tested, and get replaced (e.g.
swapping AI providers) independently of the Telegram bot and the web dashboard that consume them.

## Why this matters for the grant

The architecture is deliberately structured so that the AI-driven features central to this
grant's evaluation criteria — transaction summarization and spam/suspicious-token detection — live
in an isolated, independently testable package (`packages/ai`) rather than being entangled with
Telegram-specific or UI-specific code. This is intended to make the AI component's behavior
easy to inspect, evaluate, and iterate on in isolation as the grant program progresses.

## Diagram

See the dependency-direction diagram in
[`../docs/architecture.md`](../docs/architecture.md#dependency-direction) and the data-flow
diagram in [`../docs/system-overview.md`](../docs/system-overview.md#what-solert-does).
