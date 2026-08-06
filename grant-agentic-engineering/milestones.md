# Milestones

Grant-facing view of delivery milestones. Maps to the technical phases in
[`../docs/development-roadmap.md`](../docs/development-roadmap.md).

| # | Milestone | Deliverable | Status |
|---|---|---|---|
| 1 | Project Foundation | Monorepo scaffold, docs, tooling, CI skeleton | ✅ Complete |
| 2 | Data Layer & Chain Integration | Supabase schema live; Helius-backed SOL/SPL transfer detection working against a real wallet | Not started |
| 3 | Telegram Bot MVP | `/track`, `/untrack`, `/wallets` commands; instant notifications delivered end-to-end | Not started |
| 4 | AI Layer | AI-generated transaction summaries and spam/suspicious-token flags live in notifications; daily digest shipped | Not started |
| 5 | Web Dashboard | Authenticated dashboard for wallet management and activity history | Not started |
| 6 | Future Features (selected) | Whale/smart-money tracking, price alerts, DEX swap detection, portfolio analytics, public REST API, multi-chain support — prioritized post-MVP based on user feedback | Not started |

## Definition of done (per milestone)

A milestone is considered complete when:

- The features listed are implemented and pass `pnpm lint && pnpm typecheck && pnpm build`.
- Relevant `docs/` pages are updated to reflect the implemented behavior (not just the plan).
- A `progress-log.md` entry documents what shipped and any deviations from plan.
- (From Milestone 3 onward) the feature has been manually verified against a real Telegram bot
  and real Solana wallet activity, not just unit tests.

## Milestone 1 detail (this submission)

- pnpm + Turborepo monorepo initialized with `apps/{web,bot,api}` and
  `packages/{ai,blockchain,database,shared,config}`.
- Root and per-workspace TypeScript, ESLint, and Prettier configuration.
- Root `README.md` and six `docs/` pages covering architecture, tech stack, coding guidelines,
  API design, and the roadmap.
- `.env.example`, `.github/` community health files, and CI workflow skeleton.
- This `grant-agentic-engineering/` folder itself.
