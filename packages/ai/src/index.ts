/**
 * @solert/ai
 *
 * Natural-language layer on top of raw chain data: transaction summaries,
 * spam/suspicious token detection, and daily wallet activity digests.
 * Designed to support either OpenAI or the Claude API as the underlying
 * model provider (see `SummarizerConfig.provider`).
 *
 * Phase 1 scope: module scaffolding only — no live model calls.
 */

export * from './summarizer.js';
