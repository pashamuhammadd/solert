# @solert/web

The Solert web app — Next.js 16 (App Router) + TypeScript + Tailwind CSS 4.

## Status

Phase 1 scaffold: a single placeholder landing route (`src/app/page.tsx`).
No dashboard, no auth, no data fetching yet.

## Responsibilities (by phase)

- **Phase 1 (this phase):** App Router skeleton, Tailwind wired up, shared
  types imported from `@solert/shared` to prove the workspace linking
  works end-to-end.
- **Phase 2+:** marketing site content, authenticated wallet dashboard,
  and (per the Future Roadmap) portfolio analytics UI.

## Development

```bash
pnpm --filter @solert/web dev
```

## Environment variables

See `.env.example` at the repo root — `apps/web` primarily needs
`NEXT_PUBLIC_APP_URL`, `SUPABASE_URL`, and `SUPABASE_ANON_KEY`.
