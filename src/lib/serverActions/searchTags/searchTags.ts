'use server';

import { logger } from '@/lib/logger';
import tagService from '@/lib/services/tagService/tagService';
import z from 'zod';

/** Suggests existing tags. Works signed out, since it only finds tags on public events. */
export default async function searchTags(text: string): Promise<string[]> {
  const sanitized = z.string().max(100).safeParse(text);
  if (!sanitized.success) return [];

  try {
    return await tagService.search(sanitized.data);
  } catch (error) {
    // Tags can still be typed in without suggestions.
    logger.error('TAG_SEARCH_FAILED', { error });
    return [];
  }
}
