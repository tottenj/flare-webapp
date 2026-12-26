import type { AuthenticatedUser } from '@/lib/types/AuthenticatedUser';

// Proofs are uploaded by basicFileUpload to org/proofs/{firebaseUid}/{uuid}.{ext}.
export default function isProperProofPath(path: string, actor: AuthenticatedUser): boolean {
  if (!path || !actor?.firebaseUid) return false;
  if (path.includes('..')) return false;
  return path.startsWith(`org/proofs/${actor.firebaseUid}/`);
}
