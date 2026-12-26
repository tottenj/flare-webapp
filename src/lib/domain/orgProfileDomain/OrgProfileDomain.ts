import Phone from '@/lib/domain/phone/Phone';

export type OrgProfileDomainProps = {
  orgName: string;
  description: string;
  email: string;
  phone: string;
  website: string | null;
  status: 'DRAFT';
  locationId: string | null;
  ownerUserId: string;
};

export type CreateDraftOrgInput = {
  orgName: string;
  description: string;
  email: string;
  phone: string;
  website?: string | null;
  locationId?: string | null;
  ownerUserId: string;
};

// Empty or whitespace-only optional fields are stored as null.
function optionalText(value?: string | null) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export class OrgProfileDomain {
  constructor(public readonly props: OrgProfileDomainProps) {}

  // A newly created org starts as a DRAFT owned by its creator. It moves to
  // PENDING when submitted for review.
  static createDraft(input: CreateDraftOrgInput) {
    return new OrgProfileDomain({
      orgName: input.orgName.trim(),
      description: input.description.trim(),
      email: input.email.trim().toLowerCase(),
      phone: Phone.parse(input.phone).e164,
      website: optionalText(input.website),
      status: 'DRAFT',
      locationId: input.locationId ?? null,
      ownerUserId: input.ownerUserId,
    });
  }
}
