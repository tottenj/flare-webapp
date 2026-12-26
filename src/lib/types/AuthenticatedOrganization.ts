import type { OrganizationMemberRole } from '#prisma/generated/enums';

export type AuthenticatedOrganization = {
  userId: string;
  firebaseUid: string;
  orgId: string;
  role: OrganizationMemberRole;
};
