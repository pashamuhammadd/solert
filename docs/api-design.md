# API Design

> **Status:** planning document only. No API routes are implemented in Phase 1. This document
> establishes conventions ahead of implementation so `apps/web` route handlers and the future
> `apps/api` service are consistent from the start.

## Scope

Two API surfaces are anticipated:

1. **Internal routes in `apps/web`** (Next.js Route Handlers under `apps/web/src/app/api/`) —
   power the web dashboard itself (e.g. fetching a user's tracked wallets).
2. **`apps/api`** (standalone service) — the public/partner-facing REST API called out in the
   project's Future Roadmap, for programmatic access independent of the dashboard.

## Conventions (to apply once implementation begins)

- **Versioning:** all public endpoints under `apps/api` are prefixed `/v1/...`. Internal
  `apps/web` routes are not versioned (they ship with the app itself).
- **Response shape:** JSON, with a consistent envelope:
  ```json
  { "data": { }, "error": null }
  ```
  or, on failure:
  ```json
  { "data": null, "error": { "code": "WALLET_NOT_FOUND", "message": "..." } }
  ```
- **Auth:** `JWT_SECRET`-signed tokens for authenticated internal routes; a separate API-key
  scheme is anticipated for `apps/api` once it has external consumers (not yet designed).
- **Validation:** request bodies validated with a schema library at the route boundary (library
  choice deferred to the phase that implements the first route) — packages receive already-typed,
  validated input, never raw request bodies.
- **Rate limiting:** required before `apps/api` is exposed publicly; deferred until that phase.

## Anticipated endpoints (illustrative, not final)

| Method | Path | Purpose | Phase |
|---|---|---|---|
| `POST` | `/v1/wallets` | Register a wallet for tracking | 2+ |
| `GET` | `/v1/wallets` | List tracked wallets for the authenticated user | 2+ |
| `DELETE` | `/v1/wallets/:address` | Stop tracking a wallet | 2+ |
| `GET` | `/v1/wallets/:address/activity` | Recent wallet activity | 2+ |
| `GET` | `/v1/wallets/:address/summary` | Latest AI-generated summary | 2+ |

These are placeholders to guide package design (e.g. what `packages/database` needs to expose) —
finalize the contract when `apps/api` implementation actually begins.
