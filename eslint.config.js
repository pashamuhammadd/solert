// @ts-check

/**
 * Root ESLint configuration (flat config).
 *
 * Individual apps/packages extend this base config and layer on
 * framework-specific rules (e.g. `next/core-web-vitals` in apps/web).
 * Keeping the base config framework-agnostic lets `packages/*` (plain
 * Node/TypeScript libraries) share the same linting standards as the
 * Next.js app without pulling in React-specific plugins.
 */
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierConfig from 'eslint-config-prettier';

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.next/**',
      '**/.turbo/**',
      '**/coverage/**',
      '**/build/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': 'warn',
      'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
    },
  },
  prettierConfig,
);
