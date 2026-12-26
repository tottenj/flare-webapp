import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import jest from 'eslint-plugin-jest';
import jestDom from 'eslint-plugin-jest-dom';
import prettier from 'eslint-plugin-prettier/recommended';
import storybook from 'eslint-plugin-storybook';
import testingLibrary from 'eslint-plugin-testing-library';
import { defineConfig, globalIgnores } from 'eslint/config';

// Errors that existed when linting was added are listed in eslint-suppressions.json, so only new
// ones fail. After fixing some, run `pnpm run lint --prune-suppressions` to shorten the list.
export default defineConfig([
  globalIgnores([
    '.agents/',
    '.claude/',
    '.next/',
    'coverage/',
    'functions/',
    'next-env.d.ts',
    'prisma/generated/',
    'reports/',
    'storybook-static/',
    'test-results/',
  ]),
  ...nextVitals,
  ...nextTypescript,
  ...storybook.configs['flat/recommended'],
  {
    files: ['**/*.test.{ts,tsx}'],
    extends: [jest.configs['flat/recommended'], jestDom.configs['flat/recommended']],
    rules: {
      'jest/expect-expect': ['warn', { assertFunctionNames: ['expect', 'expect*', 'assert*'] }],
    },
  },
  {
    files: ['**/*.unit.test.tsx'],
    extends: [testingLibrary.configs['flat/react']],
  },
  {
    // Chai assertions such as `expect(x).to.be.true` are expressions.
    files: ['cypress/**/*.ts', '__tests__/e2e/**/*.ts'],
    rules: { '@typescript-eslint/no-unused-expressions': 'off' },
  },
  // Reports unformatted code and turns off rules that clash with Prettier. Keep this last.
  prettier,
]);
