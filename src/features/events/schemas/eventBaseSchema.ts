import { LocationInputSchema } from '@/lib/schemas/LocationInputSchema';
import { ZonedDateTimeString } from '@/lib/schemas/zodSchemaAdditions';
import { AGE_RANGE_VALUES } from '@/lib/types/AgeRange';
import { PRICE_TYPE_VALUES } from '@/lib/types/PriceType';

import z from 'zod';
import { EventCategory } from '../../../../prisma/generated/enums';

// The fields an organizer fills in. The form, create and edit schemas all build on this one.
export const eventBaseSchema = z.object({
  eventName: z.string().trim().min(1, 'Event name is required'),
  eventDescription: z.string().trim().min(1, 'Description is required'),
  category: z.enum(EventCategory, 'Category is required'),

  location: LocationInputSchema.optional().nullable(),
  tags: z.array(z.string()),

  startDateTime: z.string('Start date and time is required').pipe(ZonedDateTimeString),
  endDateTime: ZonedDateTimeString.nullish(),

  ageRestriction: z.enum(AGE_RANGE_VALUES, 'Age restriction is required'),
  priceType: z.enum(PRICE_TYPE_VALUES),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),

  ticketLink: z.preprocess((val) => {
    if (typeof val === 'string' && val.trim() === '') return undefined;
    return val;
  }, z.url().optional()),
});
