import { join } from 'path';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^graphql$/,
        replacement: join(__dirname, 'node_modules/graphql/index.mjs'),
      },
    ],
  },
  test: {
    globals: true,
    alias: {
      '@graphql-inspector/core': 'packages/core/src/index.ts',
      '@graphql-inspector/config': 'packages/config/src/index.ts',
      '@graphql-inspector/loaders': 'packages/loaders/loaders/src/index.ts',
    },
  },
  plugins: [
    tsconfigPaths({
      projects: [join(__dirname, 'tsconfig.test.json')],
    }),
  ],
});
