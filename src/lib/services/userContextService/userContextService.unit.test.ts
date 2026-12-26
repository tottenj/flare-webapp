import { expect } from '@jest/globals';
import type { GetUserContext } from '@/lib/schemas/userContext/GetUserContextSchema';
import { UserContextService } from '@/lib/services/userContextService/userContextService';

jest.mock('@/lib/auth/utils/getAuthenticatedUser', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('@/lib/dal/userDal/UserDal', () => ({ userDal: {} }));
jest.mock('next/navigation', () => ({ redirect: jest.fn() }));

const ctx: GetUserContext = {
  user: {
    id: 'user-1',
    firebaseUid: 'uid-1',
    email: 'user@example.com',
    role: 'USER',
    emailVerified: true,
    profilePic: null,
  },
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
  flags: { isAuthenticated: true, isAdmin: false },
};

describe('UserContextService.getOrgActor', () => {
  it("uses the role from the given membership, not the user's other ones", () => {
    const [owned, edited] = ctx.organizationMemberships;

    expect(UserContextService.getOrgActor(ctx, owned)).toEqual({
      userId: 'user-1',
      firebaseUid: 'uid-1',
      orgId: 'org-1',
      role: 'OWNER',
    });
    expect(UserContextService.getOrgActor(ctx, edited)).toEqual({
      userId: 'user-1',
      firebaseUid: 'uid-1',
      orgId: 'org-2',
      role: 'EDITOR',
    });
  });
});
