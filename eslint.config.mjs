import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['**/.next/**', '**/node_modules/**', '**/coverage/**'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{js,mjs,ts,tsx}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ['client/**/*.{ts,tsx}', 'admin/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                'server',
                'server/**',
                '**/server',
                '**/server/**',
                '@openwarnde/server',
                '@openwarnde/server/**',
              ],
              message:
                'Browser applications must access server features through the versioned API.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['server/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                'client',
                'client/**',
                'admin',
                'admin/**',
                '**/client',
                '**/client/**',
                '**/admin',
                '**/admin/**',
                '@openwarnde/client',
                '@openwarnde/admin',
              ],
              message: 'The server must not depend on browser application code.',
            },
          ],
        },
      ],
    },
  },
);
