# @solert/blockchain

Solana chain-data access layer: RPC/Helius client setup, wallet activity
monitoring, and token metadata resolution.

## Responsibilities (by phase)

- **Phase 1 (this phase):** module scaffolding and a typed
  `createRpcClient` entry point only. No live RPC calls.
- **Phase 2+:** SOL/SPL transfer detection, Helius webhook handling, token
  metadata + spam-token heuristics, whale/smart-money tracking (Future
  Features).

## Why a dedicated package

`apps/bot` (real-time monitoring) and `apps/api` (on-demand queries, future
REST API) both need the same chain-data primitives. Isolating RPC/Helius
integration here also means the provider can be swapped without touching
app code, and makes this layer independently testable/mockable.

## Usage (future)

```ts
import { createRpcClient } from '@solert/blockchain';

const rpc = createRpcClient({ heliusApiKey: process.env.HELIUS_API_KEY! });
```
