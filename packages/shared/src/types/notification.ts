/**
 * Types describing an outbound notification before it is rendered into a
 * Telegram-specific message format. Kept transport-agnostic so a future
 * email/webhook channel could reuse the same shape.
 */
export interface WalletNotification {
  walletAddress: string;
  title: string;
  body: string;
  /** Populated once AI-generated summaries are implemented (Phase 2+). */
  aiSummary?: string;
  createdAt: string;
}
