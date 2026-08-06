# Coding Guidelines

## General principles

- **TypeScript everywhere.** No `.js` source files in `apps/*` or `packages/*` (config files are
  the exception, and are themselves typed via `// @ts-check` where practical).
- **Strict mode.** All workspaces extend the root `tsconfig.base.json`, which enables `strict`
  and `noUncheckedIndexedAccess`. Do not weaken these in a workspace-level `tsconfig.json`
  without discussion.
- **Modular architecture.** Business logic belongs in `packages/*`, not in `apps/*` route
  handlers or the bot's command handlers. Apps orchestrate; packages implement.
- **No cross-app imports.** `apps/web` must never import from `apps/bot` or `apps/api` (or vice
  versa). Shared code belongs in `packages/shared` (types/constants/utils) or a dedicated
  package.
- **Environment variables** are read only at the app entry point (or a small `env.ts` module per
  app) and passed down explicitly as config — packages should never call `process.env` directly
  (see e.g. `SupabaseClientConfig` in `packages/database`). This keeps packages testable without
  environment mocking.

## Error handling

- Prefer typed errors / `Result`-style returns for expected failure modes (e.g. "wallet address
  invalid") over throwing for control flow.
- Reserve thrown exceptions for programmer errors and truly unexpected failures.
- Every external call (Supabase, Helius, Telegram, OpenAI/Claude) must have explicit error
  handling at the call site — no unhandled promise rejections.

## Naming & structure

- One exported concept per file where practical; `index.ts` re-exports the package's public API.
- File names: `kebab-case.ts`. Types/interfaces: `PascalCase`. Functions/variables: `camelCase`.
  Constants: `SCREAMING_SNAKE_CASE`.
- Every package/app has a `README.md` documenting its responsibility and current phase status
  (see any existing `packages/*/README.md` for the expected format).

## Documentation

- Non-trivial exported functions get a doc comment explaining *why*, not just *what* (the *what*
  should be evident from the function signature).
- Architectural decisions (why a package exists, why a dependency was chosen) go in `docs/`, not
  in code comments — code comments should stay close to the code they explain.

## Linting & formatting

- Run `pnpm lint` and `pnpm format:check` before opening a PR; both run in CI (see
  `.github/workflows/ci.yml`).
- Do not disable an ESLint rule inline without a comment explaining why.

## Testing (established as features land)

- Test files live alongside source as `*.test.ts` (convention reserved for Phase 2+, once
  business logic exists to test).
- Packages with external side effects (`packages/blockchain`, `packages/database`,
  `packages/ai`) should be designed so their core logic is testable with the external client
  mocked/injected, per the `createXClient(config)` factory pattern established in Phase 1.
