import { eventBaseSchema } from '@/features/events/schemas/eventBaseSchema';
import { ImageMetadataSchema } from '@/lib/schemas/proof/ImageMetadata';
import z from 'zod';

export const CreateEventSchema = eventBaseSchema.extend({
  image: ImageMetadataSchema,
  status: z.enum(['DRAFT', 'PUBLISHED']),
});

export type CreateEvent = z.infer<typeof CreateEventSchema>;
