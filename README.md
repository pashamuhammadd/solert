# Solert

**Real-time Solana wallet intelligence, delivered to Telegram.**

Solert is an AI-powered Telegram assistant for the Solana ecosystem. Instead of raw
"transaction confirmed" notifications, Solert watches the wallets you care about and turns
on-chain activity into instant, plain-language alerts — with AI-generated summaries and
spam/suspicious-token detection built in.

> **Status:** Phase 1 — Project Foundation. This repository currently contains the monorepo
> scaffold, tooling, and documentation described below. No wallet tracking, bot commands, or AI
> features are implemented yet. See [Development Workflow](#development-workflow) and
> [`docs/development-roadmap.md`](./docs/development-roadmap.md) for what's next.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Vision](#vision)
- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Core Features](#core-features)
- [Future Roadmap](#future-roadmap)
- [Tech Stack](#tech-stack)
- [Architecture Overview](#architecture-overview)
- [Folder Structure](#folder-structure)
- [Installation](#installation)
- [Development Workflow](#development-workflow)
- [Environment Variables](#environment-variables)
- [Deployment Strategy](#deployment-strategy)
- [License](#license)

---

## Project Overview

Solana wallet activity is high-volume and low-signal: a stock Solana explorer or a basic
transaction-notification bot tells you *that* something happened, not *what it means*. Solert
sits between the chain and the user, doing the interpretation work so alerts are immediately
useful instead of requiring a trip to an explorer.

## Vision

Become the default intelligence layer between Solana wallets and the people who need to react to
what happens in them — starting with individual holders on Telegram, and expanding toward whale
tracking, smart-money signals, and a full analytics platform (see [Future Roadmap](#future-roadmap)).

## Problem Statement

- Wallet activity notifications are typically raw and require manual interpretation (decoding
  program IDs, resolving token mints, judging whether a transfer is significant).
- Spam and scam tokens are airdropped into wallets constantly, and generic notification tools
  surface them with the same priority as legitimate activity.
- Tracking multiple wallets across multiple tools (explorers, exchange apps, portfolio trackers)
  fragments the user's attention exactly when timely awareness matters most.

## Solution

Solert lets a user register one or more Solana wallet addresses with a Telegram bot. It monitors
SOL and SPL token movement in real time, resolves token metadata, filters and flags likely
spam/suspicious tokens, and — where AI summarization is enabled — generates a short natural-language
explanation of what happened, plus a daily digest of wallet activity.

## Core Features

The MVP (initial release) scope:

- Track one or multiple Solana wallet addresses.
- Monitor incoming and outgoing SOL transactions.
- Monitor SPL token transfers.
- Send instant Telegram notifications.
- Display token metadata (name, symbol, logo, decimals).
- Generate AI-powered transaction summaries in natural language.
- Detect possible spam or suspicious tokens.
- Generate daily wallet activity summaries.

## Future Roadmap

Beyond the MVP:

- Whale wallet tracking.
- Smart money tracking.
- Token price alerts.
- DEX swap detection.
- Portfolio analytics.
- Web dashboard.
- REST API.
- Multi-chain support.

See [`docs/development-roadmap.md`](./docs/development-roadmap.md) for the phased plan and
[`grant-agentic-engineering/roadmap.md`](./grant-agentic-engineering/roadmap.md) for the
grant-facing milestone view.

## Tech Stack

| Layer | Choice |
|---|---|
| Web app | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Monorepo tooling | pnpm workspaces + Turborepo |
| Runtime | Node.js 20+ |
| Database / Backend-as-a-Service | Supabase (Postgres) |
| Bot platform | Telegram Bot API |
| Chain data | Solana Web3.js + Helius RPC |
| AI | OpenAI API and/or Claude API |
| Package manager | pnpm |

Full rationale in [`docs/tech-stack.md`](./docs/tech-stack.md).

## Architecture Overview

Solert is a pnpm/Turborepo monorepo with three deployable apps and five internal packages:

```
apps/web    → Next.js dashboard & marketing site (serverless-friendly deployment)
apps/bot    → Telegram bot process (long-running worker)
apps/api    → Standalone REST API (reserved for future public API)

packages/ai         → AI summarization & spam detection (OpenAI / Claude)
packages/blockchain  → Solana RPC/Helius integration & wallet monitoring
packages/database    → Supabase client & data-access layer
packages/shared       → Cross-cutting types, constants, utilities
packages/config       → Shared TypeScript/ESLint presets
```

Apps depend on packages; packages never depend on apps. This keeps chain-data logic, AI logic,
and persistence logic independently testable and reusable across the bot, the web dashboard, and
the future API. Full detail, diagrams, and the reasoning behind each boundary live in
[`docs/architecture.md`](./docs/architecture.md) and
[`docs/system-overview.md`](./docs/system-overview.md).

## Folder Structure

```
solert/
├── apps/
│   ├── web/            # Next.js 16 dashboard & marketing site
│   ├── bot/             # Telegram bot process
│   └── api/              # Standalone REST API (future)
├── packages/
│   ├── ai/               # AI summaries & spam detection
│   ├── blockchain/        # Solana RPC/Helius integration
│   ├── database/           # Supabase client & data-access layer
│   ├── shared/              # Shared types, constants, utilities
│   └── config/               # Shared TS/ESLint/Tailwind presets
├── docs/                      # Architecture & contributor documentation
├── grant-agentic-engineering/  # Grant proposal, milestones, progress log
├── .github/                     # Issue/PR templates, CI, community docs
├── .env.example
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

## Installation

**Prerequisites:** Node.js 20+, pnpm 9+.

```bash
git clone <repository-url> solert
cd solert
pnpm install
cp .env.example .env
# fill in .env with your Supabase, Telegram, Helius, and AI provider credentials
```

## Development Workflow

```bash
pnpm dev          # run all apps in dev mode (via Turborepo)
pnpm build        # build all apps and packages
pnpm lint         # lint all workspaces
pnpm typecheck    # type-check all workspaces
pnpm format       # format the repo with Prettier
```

Run a single workspace with Turborepo's `--filter` flag, e.g. `pnpm --filter @solert/web dev`.

Branch, commit, and PR conventions are documented in
[`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md).

## Environment Variables

Copy `.env.example` to `.env` and fill in the values. See the table in `.env.example` for a full
description of each variable; at a glance:

| Variable | Used by |
|---|---|
| `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | `packages/database`, `apps/web` |
| `DATABASE_URL` | `packages/database` (migrations) |
| `TELEGRAM_BOT_TOKEN` | `apps/bot` |
| `HELIUS_API_KEY` | `packages/blockchain` |
| `OPENAI_API_KEY`, `CLAUDE_API_KEY` | `packages/ai` |
| `NEXT_PUBLIC_APP_URL` | `apps/web` |
| `JWT_SECRET` | `apps/api`, `apps/web` (future auth) |

Never commit `.env` — it's covered by `.gitignore`.

## Deployment Strategy

Each app is designed to deploy independently:

- **`apps/web`** — deploys as a standard Next.js app (e.g. Vercel), taking advantage of
  serverless/edge functions for API routes.
- **`apps/bot`** — deploys as a long-running Node worker (e.g. a container on Fly.io/Railway/a
  small VM), since Telegram bot polling/webhooks require a persistent process.
- **`apps/api`** — reserved; will deploy similarly to `apps/bot` once implemented, or as
  serverless functions depending on load characteristics at that time.
- **Database** — managed Supabase project (no self-hosted Postgres in the MVP).

CI (see [`.github/workflows/ci.yml`](./.github/workflows/ci.yml)) runs install, lint, typecheck,
and build on every push/PR; deployment automation is intentionally out of scope for Phase 1.

## License

[MIT](./LICENSE) — see [`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md) for how to
contribute.
