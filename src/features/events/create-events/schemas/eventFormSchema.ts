import { eventBaseSchema } from '@/features/events/schemas/eventBaseSchema';
import { parseZonedToUTC } from '@/lib/utils/dateTime/dateTimeHelpers';
import z from 'zod';

// The database saves every event in this currency, since organizers can't choose one yet.
export const EVENT_CURRENCY = 'CAD';

const scheduleSchema = eventBaseSchema.pick({ startDateTime: true, endDateTime: true });
const priceSchema = eventBaseSchema.pick({ priceType: true, minPrice: true, maxPrice: true });

function hasValidPriceFields({ value }: { value: unknown }) {
  return priceSchema.safeParse(value).success;
}

// The base fields the form has so far. Add each field here as its section is built.
export const eventFormSchema = eventBaseSchema
  .pick({
    eventName: true,
    eventDescription: true,
    category: true,
    ageRestriction: true,
    startDateTime: true,
    endDateTime: true,
    priceType: true,
    minPrice: true,
    maxPrice: true,
    ticketLink: true,
    location: true,
    tags: true,
  })
  // The cropped poster. Saving uploads it and sends the server its storage details instead.
  .extend({ image: z.instanceof(File).nullish() })
  .refine(
    ({ startDateTime, endDateTime }) =>
      !endDateTime || parseZonedToUTC(endDateTime).utcDate > parseZonedToUTC(startDateTime).utcDate,
    {
      path: ['endDateTime'],
      error: 'The end must be after the start',
      // Zod would otherwise wait until every other field is valid.
      when: ({ value }) => scheduleSchema.safeParse(value).success,
    }
  )
  .refine(
    ({ priceType, minPrice }) =>
      (priceType !== 'FIXED' && priceType !== 'RANGE') || minPrice !== undefined,
    { path: ['minPrice'], error: 'Enter a price', when: hasValidPriceFields }
  )
  .refine(({ priceType, maxPrice }) => priceType !== 'RANGE' || maxPrice !== undefined, {
    path: ['maxPrice'],
    error: 'Enter a price',
    when: hasValidPriceFields,
  })
  .refine(
    ({ priceType, minPrice, maxPrice }) =>
      priceType !== 'RANGE' ||
      minPrice === undefined ||
      maxPrice === undefined ||
      maxPrice > minPrice,
    {
      path: ['maxPrice'],
      error: 'The maximum must be more than the minimum',
      when: hasValidPriceFields,
    }
  );

export type EventFormInput = z.input<typeof eventFormSchema>;
export type EventFormValues = z.infer<typeof eventFormSchema>;

// Leaves out fields that have no empty value, such as category, so they start unchosen.
export const emptyEventForm: Partial<EventFormInput> = {
  eventName: '',
  eventDescription: '',
  endDateTime: null,
  ticketLink: '',
  location: null,
  tags: [],
  image: null,
};
