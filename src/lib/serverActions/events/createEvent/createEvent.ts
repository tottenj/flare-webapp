'use server';
import { AppError } from '@/lib/errors/AppError';
import { extractFieldErrors } from '@/lib/errors/extractError';
import fail from '@/lib/errors/fail';
import { GeneralErrors } from '@/lib/errors/GeneralErrors';
import { logger } from '@/lib/logger';
import {
  CreateEvent,
  CreateEventSchema,
} from '@/features/events/create-events/schemas/createEventInputSchema';
import ImageService from '@/lib/services/imageService/ImageService';
import { EventService } from '@/lib/services/eventService/eventService';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import isOwnEventImagePath from '@/lib/storage/isOwnEventImagePath';
import { ActionResult } from '@/lib/types/responses/ActionResult';
import { updateTag } from 'next/cache';
import z from 'zod';

export default async function createEvent(
  orgId: string,
  input: CreateEvent
): Promise<ActionResult<null>> {
  const { actor } = await UserContextService.requireOrg(orgId);
  const sanitized = CreateEventSchema.safeParse(input);

  if (!sanitized.success) {
    const fieldErrors = extractFieldErrors(z.treeifyError(sanitized.error));
    const possiblePath = input.image?.storagePath;
    if (possiblePath && isOwnEventImagePath(possiblePath, actor.firebaseUid)) {
      await ImageService.deleteByStoragePath(possiblePath).catch((error) => {
        logger.error('STORAGE_ERROR', { error });
      });
    }
    return fail(GeneralErrors.InvalidFileInput(), fieldErrors);
  }

  try {
    await EventService.createEvent(actor, sanitized.data);
    updateTag('public-events');
  } catch (error) {
    if (error instanceof AppError) {
      return fail(error);
    }
    return fail(GeneralErrors.Unknown());
  }
  return { ok: true, data: null };
}
