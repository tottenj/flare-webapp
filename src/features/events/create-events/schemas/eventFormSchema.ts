import { eventBaseSchema } from '@/features/events/schemas/eventBaseSchema';
import z from 'zod';

// The base fields the form has so far. Add each field here as its section is built.
export const eventFormSchema = eventBaseSchema.pick({
  eventName: true,
  eventDescription: true,
});

export type EventFormInput = z.input<typeof eventFormSchema>;
export type EventFormValues = z.infer<typeof eventFormSchema>;

export const emptyEventForm: EventFormInput = {
  eventName: '',
  eventDescription: '',
};
