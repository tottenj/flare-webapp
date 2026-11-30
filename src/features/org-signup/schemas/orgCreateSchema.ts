import { LocationInputSchema } from '@/lib/schemas/LocationInputSchema';
import { ImageMetadataSchema } from '@/lib/schemas/proof/ImageMetadata';
import z from 'zod';
import { SOCIAL_CONFIG, type FileKey } from '@/lib/utils/socialConfig';
import Phone from '@/lib/domain/phone/Phone';

export const orgDetailsSchema = z.object({
  name: z.string().min(1, 'Organization name is required'),
  location: LocationInputSchema.optional(),
  description: z.string().min(1, 'Description is required'),
});

export const orgContactSchema = z.object({
  email: z.email('Invalid email address'),
  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    // Stored in E.164 form so every org's number has the same shape.
    .transform((value, ctx) => {
      const phone = Phone.tryParse(value);
      if (!phone) {
        ctx.issues.push({ code: 'custom', message: 'Enter a valid phone number', input: value });
        return z.NEVER;
      }
      return phone.e164;
    }),
  website: z
    .union([z.literal(''), z.url('Enter a valid website URL')])
    .optional()
    .transform((value) => (value === '' ? undefined : value)),
});

// Shared by the client schema and the server-side check of the stored object.
export const PROOF_MAX_BYTES = 5 * 1024 * 1024;
export const PROOF_MIME_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

export const orgSocialProofSchema = z.object({
  socialProofType: z.enum(['other', ...Object.keys(SOCIAL_CONFIG)] as [FileKey, ...FileKey[]]),
  socialProofDetails: z.string().trim().min(1, 'Enter a link, handle, or explanation'),
  socialProofFile: z
    .union([
      z
        .file()
        .max(PROOF_MAX_BYTES, 'Maximum file size is 5 MB')
        .mime(PROOF_MIME_TYPES, 'Upload a JPG, PNG, or PDF'),
      ImageMetadataSchema,
    ])
    .optional(),
});

export const orgCreateSchema = z.object({
  ...orgDetailsSchema.shape,
  ...orgContactSchema.shape,
  ...orgSocialProofSchema.shape,
});

// What the server action accepts: the proof file has already been uploaded
// client-side, so only its storage metadata is sent.
export const orgCreateSubmitSchema = orgCreateSchema.extend({
  socialProofFile: ImageMetadataSchema.optional(),
});

export const steps: { title: string; fields: readonly orgCreateFields[] }[] = [
  { title: 'Organization Details', fields: orgDetailsSchema.keyof().options },
  { title: 'Contact Information', fields: orgContactSchema.keyof().options },
  { title: 'Social Proof', fields: orgSocialProofSchema.keyof().options },
];

export function isOrgCreateField(name: string): name is orgCreateFields {
  return orgCreateSchema.keyof().safeParse(name).success;
}

// Index of the first step that contains one of these fields, or -1.
export function firstStepWith(names: string[]) {
  return steps.findIndex((step) => step.fields.some((field) => names.includes(field)));
}

export type orgCreateValues = z.infer<typeof orgCreateSchema>;
export type orgCreateInput = z.input<typeof orgCreateSchema>;
export type orgCreateFields = keyof orgCreateValues;
export type orgCreateSubmitInput = z.input<typeof orgCreateSubmitSchema>;
export type orgCreateSubmitValues = z.infer<typeof orgCreateSubmitSchema>;
