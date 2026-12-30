import { eventBaseSchema } from '@/features/events/schemas/eventBaseSchema';
import { ImageMetadataSchema } from '@/lib/schemas/proof/ImageMetadata';
import z from 'zod';

export const EditEventInputSchema = eventBaseSchema.partial().extend({
  image: z
    .discriminatedUnion('isNew', [
      z.object({ isNew: z.literal(true), metadata: ImageMetadataSchema }),
      z.object({ isNew: z.literal(false), storagePath: z.string() }),
    ])
    .optional(),
  endDateTime: eventBaseSchema.shape.endDateTime.nullable().optional(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
});

export type EditEventInput = z.infer<typeof EditEventInputSchema>;
