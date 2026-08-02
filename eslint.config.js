import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'supabase/functions', 'supabase/migrations', 'supabase/seed.sql'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      // React Compiler-era rules (purity, set-state-in-effect, immutability,
      // refs) are overly strict for this codebase's intentional patterns
      // (e.g. syncing state in effects, memoized random preview values).
      // Keep the classic rules-of-hooks + exhaustive-deps checks above.
      'react-hooks/purity': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/immutability': 'off',
      'react-hooks/refs': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    // Context providers that also export a hook, and lib files that export
    // helpers alongside a component, are valid patterns — keep fast-refresh
    // benefits without requiring component-only exports.
    files: ['src/admin/components/Toast.tsx', 'src/lib/seo.tsx'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
);
