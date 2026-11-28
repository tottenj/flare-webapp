'use server';

import { extractFieldErrors } from '@/lib/errors/extractError';
import type { ActionResult } from '@/lib/types/responses/ActionResult';
import {
  orgCreateSubmitSchema,
  PROOF_MAX_BYTES,
  PROOF_MIME_TYPES,
  type orgCreateSubmitInput,
} from '../schemas/orgCreateSchema';
import z from 'zod';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import ImageService from '@/lib/services/imageService/ImageService';
import { ImageMetadataSchema, type ImageMetadata } from '@/lib/schemas/proof/ImageMetadata';
import isProperProofPath from '../lib/isProperProofPath/isProperProofPath';
import { logger } from '@/lib/logger';
import { AppError } from '@/lib/errors/AppError';

const proofFieldError = (message: string): ActionResult<never> => ({
  ok: false,
  error: {
    code: 'INVALID_INPUT',
    message: 'Please correct the highlighted fields.',
    fieldErrors: { socialProofFile: [message] },
  },
});

async function cleanUpProof(proofPath: string) {
  await ImageService.deleteByStoragePath(proofPath).catch((err) => {
    logger.error('Failed to clean up org proof upload', { proofPath, err });
  });
}

export default async function submitOrgSignup(
  orgData: orgCreateSubmitInput
): Promise<ActionResult<null>> {
  const ctx = await UserContextService.requireUser();
  const actor = UserContextService.getUserActor(ctx);

  // Input comes from the client, so only trust the proof path after checking
  // that it lives under this user's upload folder.
  const proofPath = ImageMetadataSchema.safeParse(orgData?.socialProofFile).data?.storagePath;
  const ownsProof = proofPath !== undefined && isProperProofPath(proofPath, actor);

  if (proofPath !== undefined && !ownsProof) {
    return proofFieldError('Upload your proof file again');
  }

  const parsed = orgCreateSubmitSchema.safeParse(orgData);
  if (!parsed.success) {
    if (ownsProof) await cleanUpProof(proofPath);
    return {
      ok: false,
      error: {
        code: 'INVALID_INPUT',
        message: 'Please correct the highlighted fields.',
        fieldErrors: extractFieldErrors(z.treeifyError(parsed.error)),
      },
    };
  }
  const { data } = parsed;

  let proofFile: ImageMetadata | undefined;
  if (data.socialProofFile) {
    let stored: ImageMetadata;
    try {
      stored = await ImageService.getMetadataByStoragePath(data.socialProofFile.storagePath);
    } catch (err) {
      if (err instanceof AppError && err.code === 'STORAGE_NOT_FOUND') {
        return proofFieldError('Upload your proof file again');
      }
      logger.error('Failed to verify org proof upload', { proofPath, err });
      return {
        ok: false,
        error: {
          code: 'PROOF_VERIFICATION_FAILED',
          message: 'We couldn’t verify your proof file. Please try again.',
        },
      };
    }

    const typeAllowed = PROOF_MIME_TYPES.includes(stored.contentType ?? '');
    const sizeAllowed = stored.sizeBytes !== undefined && stored.sizeBytes <= PROOF_MAX_BYTES;
    if (!typeAllowed || !sizeAllowed) {
      await cleanUpProof(stored.storagePath);
      return proofFieldError('Upload a JPG, PNG, or PDF under 5 MB');
    }

    proofFile = {
      ...stored,
      originalName: data.socialProofFile.originalName?.trim().slice(0, 255) || undefined,
    };
  }

  // TODO: OrgSignupService.create(actor, { ...data, socialProofFile: proofFile }),
  // deleting proofFile.storagePath if the transaction fails.
  void proofFile;

  return { ok: true, data: null };
}
