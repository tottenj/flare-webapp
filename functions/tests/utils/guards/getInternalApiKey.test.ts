import { expect } from '@jest/globals';
import { INTERNAL_API_KEY } from '../../../src/secrets';
import { getInternalApiKey } from '../../../src/utils/guards/getInternalApiKey';

// jest.setup.js mocks this module for every test; here we want the real one.
jest.unmock('../../../src/utils/guards/getInternalApiKey');

const ORIGINAL_ENV = process.env;

describe('getInternalApiKey', () => {
  beforeEach(() => {
    process.env = { ...ORIGINAL_ENV };
    delete process.env.FUNCTIONS_EMULATOR;
    delete process.env.INTERNAL_API_KEY_DEV;
    jest.spyOn(INTERNAL_API_KEY, 'value').mockReturnValue('real-secret');
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  it('uses the dev key in the emulator', () => {
    process.env.FUNCTIONS_EMULATOR = 'true';
    process.env.INTERNAL_API_KEY_DEV = 'dev-key';

    expect(getInternalApiKey()).toBe('dev-key');
  });

  it('uses the secret in the emulator when there is no dev key', () => {
    process.env.FUNCTIONS_EMULATOR = 'true';

    expect(getInternalApiKey()).toBe('real-secret');
  });

  it('ignores the dev key outside the emulator', () => {
    process.env.INTERNAL_API_KEY_DEV = 'dev-key';

    expect(getInternalApiKey()).toBe('real-secret');
  });

  it('throws when no key is available', () => {
    jest.spyOn(INTERNAL_API_KEY, 'value').mockReturnValue('');

    expect(() => getInternalApiKey()).toThrow('INTERNAL_API_KEY missing');
  });
});
