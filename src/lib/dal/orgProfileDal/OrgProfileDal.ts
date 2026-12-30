import { OrgProfileDomainProps } from '@/lib/domain/orgProfileDomain/OrgProfileDomain';
import { prisma } from '../../../../prisma/prismaClient';
import { Prisma } from '#prisma/generated/client';
import { DeletedImageAsset } from '@/lib/dal/imageAssetDal/ImageAssetDal';
import { OrgCardInclude, OrgCardRow } from '@/lib/types/dto/org/OrgCardDto';
import { AdminOrgRow, adminOrgRowInclude } from '@/lib/types/dto/admin/AdminOrgDetailsDto';

export class OrgProfileDal {
  // Creates the org and its OWNER membership together.
  async create(input: OrgProfileDomainProps, tx?: Prisma.TransactionClient) {
    const client = tx ?? prisma;
    return client.organizationProfile.create({
      data: {
        orgName: input.orgName,
        description: input.description,
        email: input.email,
        phone: input.phone,
        website: input.website,
        status: input.status,
        location: input.locationId ? { connect: { id: input.locationId } } : undefined,
        members: {
          create: { userId: input.ownerUserId, role: 'OWNER' },
        },
      },
    });
  }

  async getAdminOrgCards(tx?: Prisma.TransactionClient): Promise<OrgCardRow[]> {
    const client = tx ?? prisma;
    return await client.organizationProfile.findMany({
      where: {
        status: 'PENDING',
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: OrgCardInclude,
    });
  }

  async getAdminOrgDetails(
    orgId: string,
    tx?: Prisma.TransactionClient
  ): Promise<AdminOrgRow | null> {
    const client = tx ?? prisma;
    return await client.organizationProfile.findFirst({
      where: {
        id: orgId,
        status: 'PENDING',
      },
      include: adminOrgRowInclude,
    });
  }

  async verifyOrg(orgId: string, tx?: Prisma.TransactionClient) {
    const client = tx ?? prisma;
    const result = await client.organizationProfile.updateMany({
      where: {
        id: orgId,
        status: 'PENDING',
      },
      data: {
        status: 'VERIFIED',
      },
    });

    return result.count > 0;
  }

  // Deletes orgs that would have no owner left without this user, even if they have other members.
  // Returns their images, which the cascade leaves behind.
  async deleteSolelyOwnedBy(
    userId: string,
    tx?: Prisma.TransactionClient
  ): Promise<DeletedImageAsset[]> {
    const client = tx ?? prisma;
    const imageSelect = { select: { id: true, storagePath: true } };

    const orgs = await client.organizationProfile.findMany({
      where: {
        members: {
          some: { userId, role: 'OWNER' },
          none: { userId: { not: userId }, role: 'OWNER' },
        },
      },
      select: {
        id: true,
        profilePic: imageSelect,
        proofs: { select: { imageAsset: imageSelect } },
        events: { select: { image: imageSelect } },
      },
    });

    if (orgs.length === 0) return [];

    await client.organizationProfile.deleteMany({
      where: { id: { in: orgs.map((org) => org.id) } },
    });

    return orgs.flatMap((org) => [
      ...(org.profilePic ? [org.profilePic] : []),
      ...org.proofs.map((proof) => proof.imageAsset),
      ...org.events.flatMap((event) => event.image ?? []),
    ]);
  }
}

export const orgProfileDal = new OrgProfileDal();
