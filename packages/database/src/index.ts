/**
 * @solert/database
 *
 * Data-access layer for Solert. Owns the Supabase client and (in later
 * phases) the query/repository functions that `apps/*` use to read and
 * write wallets, transactions, and notification history.
 *
 * Phase 1 scope: establish the module and its public entry point only.
 * Schema definitions, migrations, and repository functions are explicitly
 * out of scope for this phase — see docs/development-roadmap.md.
 */

export * from './client.js';
