/**
 * @solert/shared
 *
 * Framework-agnostic types, constants, and small pure-function utilities
 * that are safe to import from any app (web, bot, api) or package
 * (ai, blockchain, database) without pulling in app-specific dependencies.
 *
 * Phase 1 note: this package intentionally ships no business logic yet.
 * It exists to establish the module boundary and import path
 * (`@solert/shared`) that later phases will build on.
 */

export * from './types/wallet.js';
export * from './types/notification.js';
export * from './constants/index.js';
