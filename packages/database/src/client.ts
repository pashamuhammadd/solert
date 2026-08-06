/**
 * Supabase client factory.
 *
 * Deliberately not instantiated at module load time — callers construct a
 * client with explicit config so this package stays usable from serverless
 * environments (apps/web API routes), a long-running Node process
 * (apps/bot), and test suites alike.
 *
 * TODO(phase-2): implement using `@supabase/supabase-js` once the schema
 * (packages/database/src/schema) lands.
 */

export interface SupabaseClientConfig {
  url: string;
  serviceRoleKey: string;
}

export function createDatabaseClient(_config: SupabaseClientConfig): never {
  throw new Error(
    '[@solert/database] createDatabaseClient is not implemented yet (Phase 1 scaffolding only).',
  );
}
