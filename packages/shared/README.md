# @solert/shared

Framework-agnostic types, constants, and utility functions shared by every
app and package in the monorepo.

## Why this package exists

`apps/web`, `apps/bot`, and `apps/api` all need to agree on the shape of a
"tracked wallet" or a "notification" without importing from each other. This
package is the single source of truth for those shared contracts, so a
change to (for example) `WalletEventType` only has to happen once.

## Contents (Phase 1 scaffolding)

- `src/types/wallet.ts` — tracked wallet and wallet-event types.
- `src/types/notification.ts` — outbound notification shape.
- `src/constants/index.ts` — small app-wide constants.

No business logic lives here yet — see the project root `README.md` roadmap
for when wallet tracking, notification delivery, and AI summarization land.

## Usage

```ts
import type { TrackedWallet } from '@solert/shared';
```
