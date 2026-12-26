import { Prisma, User } from '#prisma/generated/client';
import deepMerge from '../utils/deepMerge';
import { createLocationIntegration } from './location.factory';
import { prisma } from '../../../prisma/prismaClient';
import { createUserIntegration } from './user.factory';

function buildBaseOrg(owner: User, locationId: string): Prisma.OrganizationProfileCreateInput {
  return {
    members: { create: { userId: owner.id, role: 'OWNER' } },
    orgName: `Test Org`,
    description: 'Integration Org',
    email: owner.email,
    phone: '+14165550100',
    status: 'VERIFIED',
    location: { connect: { id: locationId } },
  };
}

export async function createOrgIntegration(overrides?: {
  user?: Partial<Prisma.UserCreateInput>;
  org?: Partial<Prisma.OrganizationProfileCreateInput>;
}) {
  const user = await createUserIntegration(overrides?.user);
  const location = await createLocationIntegration();
  const org = await prisma.organizationProfile.create({
    data: deepMerge(buildBaseOrg(user, location.id), overrides?.org),
  });
  return { user, org, location };
}
