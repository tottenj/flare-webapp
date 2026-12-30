import 'server-only';
import { connection } from 'next/server';
import { cache } from 'react';
import { logger } from '@/lib/logger';
import { EventService } from '@/lib/services/eventService/eventService';
import ImageService from '@/lib/services/imageService/ImageService';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import { toEventViewer } from '@/lib/types/EventViewer';
import { mapEventToDetailsViewModel } from '../components/event-details/mapEventToDetailsViewModel';

/**
 * Loads an event for whoever is looking at it, signed in or not. Returns null when it doesn't exist
 * or they can't see it. Cached per request, so a page and its metadata share one lookup.
 */
export const getEventDetails = cache(async (eventId: string) => {
  const ctx = await UserContextService.getContext();
  const viewer = ctx ? toEventViewer(ctx) : undefined;
  // Keeps the database query out of prerendering, where Prisma's use of the current time is an error.
  await connection();
  const event = await EventService.getEventById(eventId, viewer);
  if (!event) return null;

  const imageUrl = event.imagePath ? await getPosterUrl(event.imagePath) : null;
  return mapEventToDetailsViewModel(event, imageUrl, viewer);
});

// The event is still useful without its poster.
async function getPosterUrl(path: string): Promise<string | null> {
  try {
    return await ImageService.getDownloadUrl(path);
  } catch (error) {
    logger.error('EVENT_POSTER_LOAD_FAILED', { path, error });
    return null;
  }
}
