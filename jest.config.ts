import type { Config } from 'jest';
import nextJest from 'next/jest.js';
import { config as dotenvConfig } from 'dotenv';
dotenvConfig({ path: '.env.test' });

const createJestConfig = nextJest({ dir: './' });

const sharedProjectConfig = {
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  clearMocks: true,
};

export default async (): Promise<Config> => {
  const unitConfig = await createJestConfig({
    ...sharedProjectConfig,
    displayName: 'unit',
    testMatch: ['<rootDir>/**/*.unit.test.[jt]s?(x)'],
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    coveragePathIgnorePatterns: ['node_modules', '/src/app/generated/prisma/', '/src/lib/dal/'],
    testPathIgnorePatterns: ['/node_modules/', '/app/generated/prisma/'],
  })();

  const apiConfig = await createJestConfig({
    ...sharedProjectConfig,
    displayName: 'api',
    testMatch: ['<rootDir>/**/*.api.test.[jt]s?(x)'],
    testEnvironment: 'node',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.api.ts'],
    coveragePathIgnorePatterns: ['node_modules', '/src/app/generated/prisma/'],
    testPathIgnorePatterns: ['/node_modules/', '/app/generated/prisma/'],
  })();

  const integrationConfig = await createJestConfig({
    ...sharedProjectConfig,
    displayName: 'integration',
    testMatch: ['<rootDir>/**/*.integration.test.[jt]s?(x)'],
    testEnvironment: 'node',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.integration.ts'],
  })();

  // next/jest appends defaults when passed in, so override on the resolved config.
  // HeroUI only ships ES modules, which Jest has to transform. The rest are next/jest's defaults.
  unitConfig.transformIgnorePatterns = [
    '/node_modules/(?!\\.pnpm/)(?!(@heroui|tailwind-variants|geist|next/dist/client|next/dist/shared/lib)/)',
    '^.+\\.module\\.(css|sass|scss)$',
  ];

  integrationConfig.transformIgnorePatterns = [
    '/node_modules/(?!.pnpm)(?!(geist|@prisma/client|@prisma/debug|@prisma/engines)/)',
    '/node_modules/.pnpm/(?!(geist|@prisma\\+client|@prisma\\+debug|@prisma\\+engines)@)',
    '^.+\\.module\\.(css|sass|scss)$',
  ];

  return {
    // ✅ top-level only
    collectCoverage: true,
    maxWorkers: 1,
    coverageProvider: 'v8',
    coverageDirectory: 'coverage',
    reporters: [
      'default',
      [
        'jest-junit',
        {
          outputDirectory: 'test-results',
          outputName: 'junit.xml',
          classNameTemplate: '{projectName}/{filepath}',
          titleTemplate: '{title}',
        },
      ],
    ],
    projects: [unitConfig, apiConfig, integrationConfig],
  };
};
