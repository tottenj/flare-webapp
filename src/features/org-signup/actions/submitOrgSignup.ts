'use server';

import { extractFieldErrors } from '@/lib/errors/extractError';
import type { ActionResult } from '@/lib/types/responses/ActionResult';
import { orgCreateSubmitSchema, type orgCreateSubmitInput } from '../schemas/orgCreateSchema';
import z from 'zod';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import { ImageMetadataSchema } from '@/lib/schemas/proof/ImageMetadata';
import { logger } from '@/lib/logger';
import { AppError } from '@/lib/errors/AppError';
import { RequiresStorageCleanupError } from '@/lib/errors/CleanupError';
import fail from '@/lib/errors/fail';
import { OrgProfileService } from '@/lib/services/orgProfileService.ts/orgProfileService';

const INVALID_INPUT_MESSAGE = 'Please correct the highlighted fields.';

// Service errors that belong next to a specific input rather than at form level.
const FIELD_FOR_ERROR_CODE: Record<string, keyof orgCreateSubmitInput> = {
  PROOF_REUPLOAD_REQUIRED: 'socialProofFile',
  PROOF_INVALID_FILE: 'socialProofFile',
};

function toActionError(err: unknown): ActionResult<never> {
  if (err instanceof AppError) {
    const field = FIELD_FOR_ERROR_CODE[err.code];
    if (field) {
      return {
        ok: false,
        error: {
          code: 'INVALID_INPUT',
          message: INVALID_INPUT_MESSAGE,
          fieldErrors: { [field]: [err.clientMessage] },
        },
      };
    }
    return fail(err);
  }
  logger.error('submitOrgSignup failed', { err });
  return fail(
    new AppError({ code: 'UNKNOWN', clientMessage: 'Something went wrong. Please try again.' })
  );
}

export default async function submitOrgSignup(
  orgData: orgCreateSubmitInput
): Promise<ActionResult<string>> {
  const ctx = await UserContextService.requireUser();
  const actor = UserContextService.getUserActor(ctx);
  const parsed = orgCreateSubmitSchema.safeParse(orgData);
  if (!parsed.success) {
    const proofPath = ImageMetadataSchema.safeParse(orgData?.socialProofFile).data?.storagePath;
    if (proofPath) await OrgProfileService.discardProof(proofPath, actor);
    return {
      ok: false,
      error: {
        code: 'INVALID_INPUT',
        message: INVALID_INPUT_MESSAGE,
        fieldErrors: extractFieldErrors(z.treeifyError(parsed.error)),
      },
    };
  }

  try {
    const { id } = await OrgProfileService.create(parsed.data, actor);
    return { ok: true, data: id };
  } catch (err) {
    if (err instanceof RequiresStorageCleanupError) {
      await OrgProfileService.discardProof(err.storagePath, actor);
      return toActionError(err.cause);
    }
    return toActionError(err);
  }
}
