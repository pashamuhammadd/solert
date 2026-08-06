# @solert/bot

The Telegram bot process — the primary interface end users interact with.

## Responsibilities (by phase)

- **Phase 1 (this phase):** process scaffolding and a placeholder entry
  point (`src/index.ts`) only. No Telegram API calls.
- **Phase 2+:** bot commands (`/track`, `/untrack`, `/wallets`, `/summary`),
  wallet-event subscription via `@solert/blockchain`, AI summary generation
  via `@solert/ai`, and notification delivery.

## Why a separate app from `apps/web`

The bot is a long-running Node process (polling or webhook-driven), not a
request/response web app — it has a different deployment target (a
persistent worker/container vs. a serverless Next.js deployment) and a
different lifecycle. Keeping it as its own `apps/*` entry lets it deploy,
scale, and restart independently of the web dashboard.

## Development (once dependencies are implemented)

```bash
pnpm --filter @solert/bot dev
```

Requires `TELEGRAM_BOT_TOKEN` and the other variables listed in
`.env.example` at the repo root.
