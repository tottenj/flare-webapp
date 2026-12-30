import { eventBaseSchema } from '@/features/events/schemas/eventBaseSchema';
import z from 'zod';

// The base fields the form has so far. Add each field here as its section is built.
export const eventFormSchema = eventBaseSchema.pick({
  eventName: true,
  eventDescription: true,
  category: true,
  ageRestriction: true,
});

export type EventFormInput = z.input<typeof eventFormSchema>;
export type EventFormValues = z.infer<typeof eventFormSchema>;

// Leaves out fields that have no empty value, such as category, so they start unchosen.
export const emptyEventForm: Partial<EventFormInput> = {
  eventName: '',
  eventDescription: '',
};
