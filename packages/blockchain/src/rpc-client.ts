/**
 * Helius/Solana RPC client factory.
 *
 * TODO(phase-2): wrap `@solana/web3.js` `Connection`, add Helius-specific
 * enhanced APIs (webhooks, parsed transaction history) once wallet
 * monitoring is implemented.
 */

export interface RpcClientConfig {
  heliusApiKey: string;
}

export function createRpcClient(_config: RpcClientConfig): never {
  throw new Error(
    '[@solert/blockchain] createRpcClient is not implemented yet (Phase 1 scaffolding only).',
  );
}
