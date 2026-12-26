import { describe, expect, it } from '@jest/globals';
import isOwnEventImagePath from '@/lib/storage/isOwnEventImagePath';

describe('isOwnEventImagePath', () => {
  it("accepts files in the user's own folder", () => {
    expect(isOwnEventImagePath('events/uid1/image.jpg', 'uid1')).toBe(true);
    expect(isOwnEventImagePath('events/uid1/folder/image.jpg', 'uid1')).toBe(true);
  });

  it.each([
    ['another user', 'events/uid2/image.jpg'],
    ['another user whose id starts with this one', 'events/uid12/image.jpg'],
    ['another storage folder', 'users/uid1/image.jpg'],
    ['a path that climbs out of the folder', 'events/uid1/../uid2/image.jpg'],
    ['an empty path', ''],
  ])('rejects %s', (_label, path) => {
    expect(isOwnEventImagePath(path, 'uid1')).toBe(false);
  });

  it('rejects everything when the user id is missing', () => {
    expect(isOwnEventImagePath('events//image.jpg', '')).toBe(false);
  });
});
