import { LocationInputSchema } from '@/lib/schemas/LocationInputSchema';
import { ZonedDateTimeString } from '@/lib/schemas/zodSchemaAdditions';
import { AGE_RANGE_VALUES } from '@/lib/types/AgeRange';
import { PRICE_TYPE_VALUES } from '@/lib/types/PriceType';

import z from 'zod';
import { EventCategory } from '../../../../prisma/generated/enums';

// EventDomain enforces the same limit when an event is saved.
export const MAX_EVENT_TAGS = 5;

// The fields an organizer fills in. The form, create and edit schemas all build on this one.
export const eventBaseSchema = z.object({
  eventName: z.string().trim().min(1, 'Event name is required'),
  eventDescription: z.string().trim().min(1, 'Description is required'),
  category: z.enum(EventCategory, 'Category is required'),

  location: LocationInputSchema.optional().nullable(),
  tags: z.array(z.string()).max(MAX_EVENT_TAGS, `Add up to ${MAX_EVENT_TAGS} tags`),

  startDateTime: z.string('Start date and time is required').pipe(ZonedDateTimeString),
  endDateTime: ZonedDateTimeString.nullish(),

  ageRestriction: z.enum(AGE_RANGE_VALUES, 'Age restriction is required'),
  priceType: z.enum(PRICE_TYPE_VALUES, 'Price type is required'),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),

  // Only web pages: people click this link, and events with any other kind can't be loaded.
  ticketLink: z
    .string()
    .trim()
    .transform((link) => link || undefined)
    .pipe(
      z.url({ protocol: /^https?$/, error: 'Enter a full link, starting with https://' }).optional()
    )
    .optional(),
});
