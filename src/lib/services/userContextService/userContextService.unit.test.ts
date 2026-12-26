import { expect } from '@jest/globals';
import getAuthenticatedUser from '@/lib/auth/utils/getAuthenticatedUser';
import { userDal } from '@/lib/dal/userDal/UserDal';
import { UserContextService } from '@/lib/services/userContextService/userContextService';

jest.mock('@/lib/auth/utils/getAuthenticatedUser', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('@/lib/dal/userDal/UserDal', () => ({
  userDal: { findContextByFirebaseUid: jest.fn() },
}));
// The real redirect() throws to stop rendering, so the mock has to as well.
jest.mock('next/navigation', () => ({
  redirect: jest.fn((path: string) => {
    throw new Error(`redirect:${path}`);
  }),
}));

const userActor = { userId: 'user-1', firebaseUid: 'uid-1' };

const userRow = {
  id: 'user-1',
  firebaseUid: 'uid-1',
  email: 'user@example.com',
  role: 'USER',
  profilePic: null,
  organizationMemberships: [
    {
      role: 'OWNER',
      organization: { id: 'org-1', orgName: 'First', status: 'VERIFIED', locationId: null },
    },
    {
      role: 'EDITOR',
      organization: { id: 'org-2', orgName: 'Second', status: 'DRAFT', locationId: null },
    },
  ],
};

describe('UserContextService', () => {
  beforeEach(() => {
    (getAuthenticatedUser as jest.Mock).mockResolvedValue({ uid: 'uid-1', emailVerified: true });
    (userDal.findContextByFirebaseUid as jest.Mock).mockResolvedValue(userRow);
  });

  it('requireUser returns the user as the actor', async () => {
    const { actor } = await UserContextService.requireUser();
    expect(actor).toEqual(userActor);
  });

  it('requireUser redirects to sign in when signed out', async () => {
    (getAuthenticatedUser as jest.Mock).mockResolvedValue(null);
    await expect(UserContextService.requireUser()).rejects.toThrow('redirect:/signin');
  });

  it('requireOrg returns an actor with the role held in that organization', async () => {
    const owned = await UserContextService.requireOrg('org-1');
    const edited = await UserContextService.requireOrg('org-2');

    expect(owned.actor).toEqual({ ...userActor, orgId: 'org-1', role: 'OWNER' });
    expect(edited.actor).toEqual({ ...userActor, orgId: 'org-2', role: 'EDITOR' });
  });

  it('requireOrg redirects when the user is not a member', async () => {
    await expect(UserContextService.requireOrg('org-3')).rejects.toThrow('redirect:/dashboard');
  });

  it('requireAdmin redirects users who are not Flare admins', async () => {
    await expect(UserContextService.requireAdmin()).rejects.toThrow('redirect:/');
  });

  it('requireAdmin returns the admin as the actor', async () => {
    (userDal.findContextByFirebaseUid as jest.Mock).mockResolvedValue({
      ...userRow,
      role: 'ADMIN',
    });
    const { actor } = await UserContextService.requireAdmin();
    expect(actor).toEqual(userActor);
  });
});
