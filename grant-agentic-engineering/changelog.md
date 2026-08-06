# Changelog

All notable changes to Solert are recorded here, newest first. Format loosely follows
[Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added

- Initial monorepo scaffold: pnpm workspaces + Turborepo, `apps/{web,bot,api}`,
  `packages/{ai,blockchain,database,shared,config}`.
- Root and per-workspace TypeScript, ESLint (flat config), and Prettier configuration.
- Root `README.md` and full `docs/` set (architecture, tech stack, coding guidelines, API design,
  system overview, development roadmap).
- `grant-agentic-engineering/` documentation set (proposal, milestones, roadmap, architecture,
  progress log).
- `.env.example` covering Supabase, Telegram, Helius, OpenAI/Claude, and app configuration.
- `.github/` community health files (issue templates, PR template, `CODE_OF_CONDUCT.md`,
  `CONTRIBUTING.md`, `SECURITY.md`) and a CI workflow skeleton.
- MIT `LICENSE`.

<!--
Add new entries above this line as work lands, e.g.:

## [0.1.0] - YYYY-MM-DD
### Added
- ...
-->
