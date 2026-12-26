import 'server-only';
import { UniqueConstraintError } from '../../errors/DalErrors';
import { prisma } from '../../../../prisma/prismaClient';
import { DeletedImageAsset } from '@/lib/dal/imageAssetDal/ImageAssetDal';
import { Prisma, User } from '../../../../prisma/generated/client';

export class UserDal {
  async findByFirebaseUid(
    firebaseUid: string,
    tx?: Prisma.TransactionClient
  ): Promise<User | null> {
    const client = tx ?? prisma;
    return await client.user.findUnique({
      where: { firebaseUid },
    });
  }

  async findContextByFirebaseUid(firebaseUid: string, tx?: Prisma.TransactionClient) {
    const client = tx ?? prisma;
    return await client.user.findUnique({
      where: { firebaseUid },
      include: {
        organizationMemberships: {
          select: {
            role: true,
            organization: {
              select: {
                id: true,
                orgName: true,
                status: true,
                locationId: true,
              },
            },
          },
        },
        profilePic: {
          include: { imageAsset: true },
        },
      },
    });
  }

  async create(input: Prisma.UserCreateInput, tx?: Prisma.TransactionClient): Promise<User> {
    if (tx) return await tx.user.create({ data: input });
    return await prisma.user.create({ data: input });
  }

  async createIfNotExists(
    input: Prisma.UserCreateInput,
    tx?: Prisma.TransactionClient
  ): Promise<User> {
    const client = tx ?? prisma;

    const existing = await this.findByFirebaseUid(input.firebaseUid, client);
    if (existing) return existing;

    try {
      return await client.user.create({ data: input });
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
        throw new UniqueConstraintError('User already exists');
      }
      throw e;
    }
  }

  async markActive(firebaseUid: string): Promise<User> {
    return await prisma.user.update({
      where: { firebaseUid },
      data: {
        status: 'ACTIVE',
      },
    });
  }

  async deleteUser(userId: string, tx?: Prisma.TransactionClient): Promise<DeletedImageAsset[]> {
    const client = tx ?? prisma;

    const user = await client.user.findUnique({
      where: { id: userId },
      select: {
        profilePic: {
          select: {
            imageAsset: {
              select: { id: true, storagePath: true },
            },
          },
        },
      },
    });

    if (!user) return [];

    await client.user.delete({
      where: { id: userId },
    });

    return user.profilePic ? [user.profilePic.imageAsset] : [];
  }
}

export const userDal = new UserDal();
