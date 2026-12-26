import 'server-only';

import { RequiresStorageCleanupError } from '@/lib/errors/CleanupError';
import {
  PROOF_MAX_BYTES,
  PROOF_MIME_TYPES,
  type orgCreateSubmitValues,
} from '@/features/org-signup/schemas/orgCreateSchema';
import isProperProofPath from '@/features/org-signup/lib/isProperProofPath/isProperProofPath';
import type { AuthenticatedUser } from '@/lib/types/AuthenticatedUser';
import type { ImageMetadata } from '@/lib/schemas/proof/ImageMetadata';
import ImageService from '@/lib/services/imageService/ImageService';
import { AppError } from '@/lib/errors/AppError';
import { OrgProofErrors } from '@/lib/errors/orgProofErrors';
import { logger } from '@/lib/logger';
import { locationDal } from '@/lib/dal/locationDal/LocationDal';
import { orgProfileDal } from '@/lib/dal/orgProfileDal/OrgProfileDal';
import { orgSocialDal } from '@/lib/dal/orgSocialDal/OrgSocialDal';
import { orgProofDal } from '@/lib/dal/orgProofDal/OrgProofDal';
import { OrgProfileDomain } from '@/lib/domain/orgProfileDomain/OrgProfileDomain';
import { resolveProofPlatform } from '@/lib/utils/socialConfig';
import { prisma } from '../../../../prisma/prismaClient';

export class OrgProfileService {
  /**
   * Creates a DRAFT org owned by the actor, with its location, social proof
   * details, and optional proof file, all in one transaction.
   *
   * Throws:
   * - AppError (OrgProofErrors) when the proof can't be used; nothing to clean up
   * - RequiresStorageCleanupError once a verified proof upload must be deleted;
   *   its `cause` is the error to report
   */
  static async create(
    input: orgCreateSubmitValues,
    actor: AuthenticatedUser
  ): Promise<{ id: string }> {
    const proofFile = input.socialProofFile
      ? await this.verifyProof(input.socialProofFile, actor)
      : undefined;
    const platform = resolveProofPlatform(input.socialProofType);

    try {
      return await prisma.$transaction(async (tx) => {
        const location = input.location ? await locationDal.create(input.location, tx) : null;
        const draft = OrgProfileDomain.createDraft({
          orgName: input.name,
          description: input.description,
          email: input.email,
          phone: input.phone,
          website: input.website,
          locationId: location?.id,
          ownerUserId: actor.userId,
        });
        const org = await orgProfileDal.create(draft.props, tx);

        await orgSocialDal.create(org.id, [{ platform, handle: input.socialProofDetails }], tx);
        if (proofFile) await orgProofDal.create(org.id, { platform, file: proofFile }, tx);
        return { id: org.id };
      });
    } catch (err) {
      if (proofFile) {
        throw new RequiresStorageCleanupError(
          'Org creation failed after proof upload',
          proofFile.storagePath,
          { cause: err }
        );
      }
      throw err;
    }
  }

  // The only way org proof uploads get deleted. Paths may come from the client,
  // so only delete ones under the actor's folder. Never throws.
  static async discardProof(storagePath: string, actor: AuthenticatedUser) {
    if (!isProperProofPath(storagePath, actor)) return;
    await ImageService.deleteByStoragePath(storagePath).catch((err) => {
      logger.error('Failed to clean up org proof upload', { storagePath, err });
    });
  }

  // Checks the upload against what Cloud Storage recorded, not what the client sent.
  private static async verifyProof(
    proof: ImageMetadata,
    actor: AuthenticatedUser
  ): Promise<ImageMetadata> {
    if (!isProperProofPath(proof.storagePath, actor)) throw OrgProofErrors.ReuploadRequired();
    let stored: ImageMetadata;
    try {
      stored = await ImageService.getMetadataByStoragePath(proof.storagePath);
    } catch (err) {
      if (err instanceof AppError && err.code === 'STORAGE_NOT_FOUND') {
        throw OrgProofErrors.ReuploadRequired();
      }
      logger.error('Failed to verify org proof upload', { storagePath: proof.storagePath, err });
      throw OrgProofErrors.VerificationFailed();
    }

    const typeAllowed = PROOF_MIME_TYPES.includes(stored.contentType ?? '');
    const sizeAllowed = stored.sizeBytes !== undefined && stored.sizeBytes <= PROOF_MAX_BYTES;
    if (!typeAllowed || !sizeAllowed) {
      throw new RequiresStorageCleanupError('Proof upload failed validation', stored.storagePath, {
        cause: OrgProofErrors.InvalidFile(),
      });
    }

    return {
      ...stored,
      originalName: proof.originalName?.trim().slice(0, 255) || undefined,
    };
  }
}
