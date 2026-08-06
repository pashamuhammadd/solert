# @solert/database

Data-access layer for Solert, built on Supabase (Postgres).

## Responsibilities (by phase)

- **Phase 1 (this phase):** module scaffolding and a typed
  `createDatabaseClient` entry point only. No schema, no migrations, no
  queries.
- **Phase 2+:** wallet/transaction/notification schema, typed repository
  functions (`getTrackedWallets`, `recordTransaction`, ...), and Supabase
  migrations under `supabase/migrations`.

## Why a dedicated package

Both `apps/web` (dashboard, future REST API) and `apps/bot` (Telegram bot)
need the same data-access functions. Centralizing them here means the
query logic — and its tests — are written once and the schema can evolve
without touching app code.

## Usage (future)

```ts
import { createDatabaseClient } from '@solert/database';

const db = createDatabaseClient({
  url: process.env.SUPABASE_URL!,
  serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY!,
});
```
