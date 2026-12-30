import { eventBaseSchema } from '@/features/events/schemas/eventBaseSchema';
import { parseZonedToUTC } from '@/lib/utils/dateTime/dateTimeHelpers';
import z from 'zod';

const scheduleSchema = eventBaseSchema.pick({ startDateTime: true, endDateTime: true });

// The base fields the form has so far. Add each field here as its section is built.
export const eventFormSchema = eventBaseSchema
  .pick({
    eventName: true,
    eventDescription: true,
    category: true,
    ageRestriction: true,
    startDateTime: true,
    endDateTime: true,
  })
  .refine(
    ({ startDateTime, endDateTime }) =>
      !endDateTime || parseZonedToUTC(endDateTime).utcDate > parseZonedToUTC(startDateTime).utcDate,
    {
      path: ['endDateTime'],
      error: 'The end must be after the start',
      // Zod would otherwise wait until every other field is valid.
      when: ({ value }) => scheduleSchema.safeParse(value).success,
    }
  );

export type EventFormInput = z.input<typeof eventFormSchema>;
export type EventFormValues = z.infer<typeof eventFormSchema>;

// Leaves out fields that have no empty value, such as category, so they start unchosen.
export const emptyEventForm: Partial<EventFormInput> = {
  eventName: '',
  eventDescription: '',
  endDateTime: null,
};
