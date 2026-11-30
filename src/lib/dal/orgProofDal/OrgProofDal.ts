import { ImageMetadata } from '@/lib/schemas/proof/ImageMetadata';
import { Prisma } from '#prisma/generated/client';
import { prisma } from '../../../../prisma/prismaClient';
import { ProofPlatform } from '@/lib/domain/ProofPlatform';

export type CreateOrgProofInput = {
  platform: ProofPlatform;
  // Verified against Cloud Storage before it reaches the DAL.
  file: ImageMetadata;
};

export class OrgProofDal {
  // Records an uploaded proof file (ImageAsset) and links it to the org.
  async create(orgId: string, input: CreateOrgProofInput, tx?: Prisma.TransactionClient) {
    const client = tx ?? prisma;
    return client.orgProofFile.create({
      data: {
        organization: { connect: { id: orgId } },
        platform: input.platform,
        imageAsset: {
          create: {
            storagePath: input.file.storagePath,
            contentType: input.file.contentType,
            sizeBytes: input.file.sizeBytes,
            originalName: input.file.originalName,
          },
        },
      },
      include: { imageAsset: true },
    });
  }
}

export const orgProofDal = new OrgProofDal();
