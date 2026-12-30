import z from 'zod';

// Field names match CreateEventBaseSchema, which the create event action accepts.
export const eventFormSchema = z.object({
  eventName: z.string().trim().min(1, 'Event name is required'),
  eventDescription: z.string().trim().min(1, 'Description is required'),
});

export type EventFormInput = z.input<typeof eventFormSchema>;
export type EventFormValues = z.infer<typeof eventFormSchema>;

export const emptyEventForm: EventFormInput = {
  eventName: '',
  eventDescription: '',
};
