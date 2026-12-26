// Event images are uploaded to events/{firebaseUid}/... The slash after the uid matters:
// without it, "uid1" would also match files belonging to "uid12".
export default function isOwnEventImagePath(path: string, firebaseUid: string): boolean {
  if (!path || !firebaseUid) return false;
  if (path.includes('..')) return false;
  return path.startsWith(`events/${firebaseUid}/`);
}
