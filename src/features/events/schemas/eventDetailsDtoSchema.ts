import z from 'zod';
import { eventDtoSchema } from './eventDtoSchema';

// Adds the fields only a single event's page needs, so event lists don't load them.
export const eventDetailsDtoSchema = eventDtoSchema.extend({
  organization: eventDtoSchema.shape.organization.extend({
    description: z.string(),
    website: z.string().nullable(),
  }),
});

export type EventDetailsDto = z.infer<typeof eventDetailsDtoSchema>;
