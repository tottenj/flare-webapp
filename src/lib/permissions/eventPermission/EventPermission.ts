import { AuthenticatedOrganization } from "@/lib/types/AuthenticatedOrganization";
import { EventViewer } from "@/lib/types/EventViewer";
import { EventStatus, OrgStatus } from "../../../../prisma/generated/enums";

export default class EventPermission {
  static canView(
    event: { organizationId: string; status: EventStatus; organization: { status: OrgStatus } },
    viewer?: EventViewer
  ) {
    const isMember = viewer?.orgIds.includes(event.organizationId) ?? false;
    const isPublished = event.status === EventStatus.PUBLISHED;
    const isOrgVerified = event.organization.status === OrgStatus.VERIFIED;

    return isMember || (isPublished && isOrgVerified);
  }

  static canEdit(event: { organizationId: string }, actor: AuthenticatedOrganization) {
    return actor.orgId === event.organizationId;
  }

  static canDelete(event: { organizationId: string }, actor: AuthenticatedOrganization) {
    return actor.orgId === event.organizationId;
  }

  static canCreate(actor: AuthenticatedOrganization) {
    return !!actor.orgId;
  }
}
