# @solert/ai

Natural-language layer on top of raw chain data.

## Responsibilities (by phase)

- **Phase 1 (this phase):** module scaffolding and a typed
  `createSummarizer` entry point only. No live model calls.
- **Phase 2+:** AI-generated transaction summaries, spam/suspicious token
  detection heuristics, and daily wallet activity digests.

## Why a dedicated package

Model-provider logic (prompt templates, provider selection between OpenAI
and Claude, retry/fallback behavior) changes independently of both the
Telegram bot and the chain-data layer. Isolating it here keeps `apps/bot`
focused on delivery and `packages/blockchain` focused on chain data.

## Usage (future)

```ts
import { createSummarizer } from '@solert/ai';

const summarizer = createSummarizer({ provider: 'claude', apiKey: process.env.CLAUDE_API_KEY! });
```
