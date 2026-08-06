# Architecture

## Monorepo layout

Solert uses a pnpm-workspace + Turborepo monorepo with two top-level workspace groups:

- **`apps/*`** — deployable applications. Each has its own build/deploy lifecycle.
- **`packages/*`** — internal libraries. Never deployed on their own; consumed by `apps/*` (and,
  where useful, by each other) via the `@solert/*` workspace protocol.

### Dependency direction

```
apps/web ─┐
apps/bot ─┼──▶ packages/ai ─▶ packages/shared
apps/api ─┘    packages/blockchain ─▶ packages/shared
               packages/database ─▶ packages/shared
               packages/config (dev-time only: tsconfig/eslint presets)
```

Rule: **apps depend on packages; packages never depend on apps.** `packages/shared` is the only
package the other three internal packages (`ai`, `blockchain`, `database`) may depend on — this
keeps them independently swappable and prevents circular imports.

## Why each folder exists

| Folder | Reason it's separate |
|---|---|
| `apps/web` | User-facing dashboard/marketing site. Serverless-deployable, has its own release cadence, and is the only app with a browser-facing UI. |
| `apps/bot` | Long-running Telegram process. Different deployment target (persistent worker) and lifecycle than `apps/web`; isolating it means a bot restart/redeploy never affects the web app. |
| `apps/api` | Reserved for a future public/partner REST API. Kept separate from `apps/web`'s route handlers so its auth model and versioning can evolve independently once implemented. |
| `packages/ai` | AI-provider logic (prompting, provider selection, spam heuristics) changes on its own schedule and is consumed by both `apps/bot` and (eventually) `apps/web`. Isolating it means provider swaps (OpenAI ↔ Claude) touch one package. |
| `packages/blockchain` | All Solana/Helius RPC integration. Isolating it means chain-provider details (RPC endpoint, webhook format) don't leak into app code, and this layer can be unit-tested with mocked chain data. |
| `packages/database` | Single data-access layer over Supabase. Prevents `apps/web`, `apps/bot`, and `apps/api` from each writing their own (possibly inconsistent) queries against the same tables. |
| `packages/shared` | Cross-cutting types/constants (e.g. `TrackedWallet`, `WalletEventType`) that every app and package needs to agree on, with zero framework dependencies so it's safe to import anywhere. |
| `packages/config` | Centralizes TypeScript/ESLint/Tailwind configuration so lint/type rules are defined once and inherited, not copy-pasted per workspace. |
| `docs/` | Contributor-facing technical documentation, kept separate from the grant-facing narrative in `grant-agentic-engineering/`. |
| `grant-agentic-engineering/` | Grant proposal, milestone tracking, and a running progress log — audience is grant reviewers, not contributors, hence the separate top-level folder. |

## Future package responsibilities

As Future Features are implemented, they slot into existing packages rather than requiring new
top-level folders in most cases:

- **Whale / smart-money tracking** → `packages/blockchain` (new classification logic) +
  `packages/database` (new tables) — no new package needed.
- **Token price alerts** → `packages/blockchain` (price feed integration) + a new `alerts`
  scheduling module inside `apps/bot`.
- **DEX swap detection** → `packages/blockchain` (swap-instruction parsing).
- **Portfolio analytics** → primarily `apps/web` (UI/aggregation) reading from
  `packages/database`.
- **Multi-chain support** → the point at which `packages/blockchain` would likely be split into
  `packages/blockchain-solana` + `packages/blockchain-<chain>` behind a shared interface; not
  attempted in Phase 1 to avoid premature abstraction.

## Why this scales

- **Independent deploys** — `apps/bot` can ship a hotfix without rebuilding/redeploying
  `apps/web`, and vice versa.
- **Enforced boundaries** — the apps-depend-on-packages rule (enforced by convention now,
  lint-rule-enforceable later) prevents the "everything imports everything" problem common in
  early-stage monorepos.
- **Incremental builds** — Turborepo caches per-package build/lint/typecheck output, so CI and
  local dev only redo work for what actually changed.
- **Provider swappability** — chain RPC provider, AI provider, and database are each behind a
  single package boundary, so switching (e.g. Helius → another RPC provider) is a
  `packages/blockchain`-only change.
