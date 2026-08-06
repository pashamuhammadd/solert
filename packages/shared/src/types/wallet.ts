/**
 * Core domain types for tracked wallets.
 *
 * These shapes are intentionally minimal placeholders for Phase 1 —
 * they define the contract that `packages/database`, `packages/blockchain`,
 * and `apps/*` will implement against in later phases, without committing
 * to a database schema yet.
 */

/** A Solana wallet address being tracked by a Solert user. */
export interface TrackedWallet {
  /** Base58-encoded Solana public key. */
  address: string;
  /** Optional user-defined label (e.g. "Trading wallet"). */
  label?: string;
  /** ISO 8601 timestamp of when tracking started. */
  createdAt: string;
}

/** Supported on-chain event categories that Solert watches for. */
export type WalletEventType =
  | 'SOL_TRANSFER_IN'
  | 'SOL_TRANSFER_OUT'
  | 'SPL_TRANSFER_IN'
  | 'SPL_TRANSFER_OUT'
  | 'UNKNOWN';
