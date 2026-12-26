// Storage folders the internal storage endpoints may operate on.
export const ALLOWED_PREFIXES = ['users/', 'org/proofs/', 'events/'] as const;

export function isAllowedStoragePath(storagePath: string): boolean {
  if (storagePath.includes('..')) return false;
  return ALLOWED_PREFIXES.some((prefix) => storagePath.startsWith(prefix));
}
