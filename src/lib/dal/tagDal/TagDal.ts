import { Prisma } from '#prisma/generated/client';
import { prisma } from '#prisma/prismaClient';

export default class TagDal {
  async createAndIncrement(label: string, tx?: Prisma.TransactionClient) {
    const client = tx ?? prisma;
    return await client.tag.upsert({
      where: { label: label },
      update: { usageCount: { increment: 1 } },
      create: { label: label, usageCount: 1 },
      select: { id: true },
    });
  }

  /** The most used tags containing the text. Only tags on events the public can see. */
  async search(text: string, limit: number, tx?: Prisma.TransactionClient) {
    const client = tx ?? prisma;
    return await client.tag.findMany({
      where: {
        label: { contains: text },
        events: {
          some: { event: { status: 'PUBLISHED', organization: { status: 'VERIFIED' } } },
        },
      },
      orderBy: [{ usageCount: 'desc' }, { label: 'asc' }],
      take: limit,
      select: { label: true },
    });
  }
}

export const tagDal = new TagDal();
