/**
 * @solert/blockchain
 *
 * Everything that talks to the Solana chain: RPC/Helius client setup,
 * wallet activity monitoring (SOL + SPL transfers), and token metadata
 * resolution. Consumers (apps/bot, apps/api) should depend on this
 * package's exports rather than importing `@solana/web3.js` directly, so
 * RPC-provider details stay swappable.
 *
 * Phase 1 scope: module scaffolding only — no RPC calls, no subscriptions.
 * See docs/development-roadmap.md for when monitoring lands.
 */

export * from './rpc-client.js';
