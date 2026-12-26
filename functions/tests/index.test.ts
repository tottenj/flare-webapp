import { expect } from '@jest/globals';

const ORIGINAL_ENV = process.env;
const SEED_FUNCTIONS = ['seedAuthEmulator', 'seedStorageEmulator'];

function loadFunctionNames(): string[] {
  let names: string[] = [];
  jest.isolateModules(() => {
    names = Object.keys(require('../src/index'));
  });
  return names;
}

describe('exported functions', () => {
  beforeEach(() => {
    process.env = { ...ORIGINAL_ENV };
    delete process.env.FUNCTIONS_EMULATOR;
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  it('never deploys the seed functions', () => {
    const names = loadFunctionNames();

    expect(names).toContain('getDownloadUrl');
    SEED_FUNCTIONS.forEach((name) => expect(names).not.toContain(name));
  });

  it('includes the seed functions in the emulator', () => {
    process.env.FUNCTIONS_EMULATOR = 'true';

    expect(loadFunctionNames()).toEqual(expect.arrayContaining(SEED_FUNCTIONS));
  });
});
