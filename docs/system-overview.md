# System Overview

## What Solert does

Solert monitors a set of user-registered Solana wallet addresses and delivers real-time,
AI-interpreted activity alerts to Telegram. At a high level, the intended data flow (from Phase 2
onward) is:

```
Solana chain
     │  (SOL / SPL transfers)
     ▼
Helius RPC (webhooks / enhanced APIs)
     │
     ▼
apps/bot  ──uses──▶  packages/blockchain  (parse + classify event)
     │                       │
     │                       ▼
     │              packages/database     (persist event, dedupe)
     │
     ├──uses──▶ packages/ai               (summarize, spam-score)
     │
     ▼
Telegram Bot API  ──▶  end user
```

`apps/web` and `apps/api` read from the same `packages/database` layer to eventually power a
dashboard and public API on top of the same underlying data, without duplicating chain-monitoring
logic.

## Actors

- **End user** — registers wallet(s) via Telegram commands, receives alerts.
- **Solert bot process (`apps/bot`)** — the always-on component; owns the monitoring loop.
- **Solert web app (`apps/web`)** — currently a placeholder landing page; future dashboard.
- **Solert API (`apps/api`)** — reserved for a future public/partner-facing REST API.

## Phase 1 scope

This document describes the target system. As of Phase 1 (this repository state), none of the
runtime behavior above exists yet — only the module boundaries that this data flow will be built
inside of. See [`development-roadmap.md`](./development-roadmap.md) for what each subsequent
phase adds.
