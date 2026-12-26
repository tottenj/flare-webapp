import getAuthenticatedUser from '@/lib/auth/utils/getAuthenticatedUser';
import { userDal } from '@/lib/dal/userDal/UserDal';
import {
  GetUserContext,
  GetUserContextSchema,
} from '@/lib/schemas/userContext/GetUserContextSchema';
import { AuthenticatedOrganization } from '@/lib/types/AuthenticatedOrganization';
import { redirect } from 'next/navigation';
import { cache } from 'react';

export type OrganizationMembership = GetUserContext['organizationMemberships'][number];

export class UserContextService {
  private static resolve = cache(async (): Promise<GetUserContext | null> => {
    const authUser = await getAuthenticatedUser();
    if (!authUser) return null;
    const user = await userDal.findContextByFirebaseUid(authUser.uid);
    if (!user) return null;

    const isAdmin = user.role === 'ADMIN';

    return GetUserContextSchema.parse({
      actor: { userId: user.id, firebaseUid: user.firebaseUid },
      user: {
        id: user.id,
        firebaseUid: user.firebaseUid,
        email: user.email,
        role: user.role,
        emailVerified: authUser.emailVerified,
        profilePic: user.profilePic?.imageAsset?.storagePath ?? null,
      },
      organizationMemberships: user.organizationMemberships,
      flags: {
        isAuthenticated: true,
        isAdmin,
      },
    });
  });

  /** Returns null when signed out, instead of redirecting. */
  static async getContext(): Promise<GetUserContext | null> {
    return await this.resolve();
  }

  static async requireUser(): Promise<GetUserContext> {
    const ctx = await this.resolve();
    if (!ctx) redirect('/signin');
    return ctx;
  }

  static async requireOrg(organizationId: string) {
    const ctx = await this.requireUser();
    const membership = ctx.organizationMemberships.find(
      ({ organization }) => organization.id === organizationId
    );
    if (!membership) redirect('/dashboard');
    return { ctx, membership, actor: this.getOrgActor(ctx, membership) };
  }

  static async requireAdmin(): Promise<GetUserContext> {
    const ctx = await this.requireUser();
    if (!ctx.flags.isAdmin) redirect('/');
    return ctx;
  }

  static getOrgActor(
    ctx: GetUserContext,
    membership: OrganizationMembership
  ): AuthenticatedOrganization {
    return {
      ...ctx.actor,
      orgId: membership.organization.id,
      role: membership.role,
    };
  }
}
