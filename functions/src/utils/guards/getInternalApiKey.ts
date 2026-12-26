import { INTERNAL_API_KEY } from '../../secrets';

export function getInternalApiKey(): string {
  // The dev key only counts in the emulator, so setting it on a deployed
  // function can't override the real secret.
  const devKey =
    process.env.FUNCTIONS_EMULATOR === 'true' ? process.env.INTERNAL_API_KEY_DEV : undefined;
  const key = devKey ?? INTERNAL_API_KEY.value();
  if (!key) {
    throw new Error('INTERNAL_API_KEY missing');
  }
  return key;
}