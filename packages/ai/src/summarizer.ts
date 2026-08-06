/**
 * Transaction summarizer.
 *
 * TODO(phase-2+): implement prompt construction + provider call once
 * `@solert/blockchain` can supply parsed transaction data to summarize.
 */

export type AiProvider = 'openai' | 'claude';

export interface SummarizerConfig {
  provider: AiProvider;
  apiKey: string;
}

export function createSummarizer(_config: SummarizerConfig): never {
  throw new Error(
    '[@solert/ai] createSummarizer is not implemented yet (Phase 1 scaffolding only).',
  );
}
