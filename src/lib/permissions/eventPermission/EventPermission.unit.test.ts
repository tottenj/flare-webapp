import { describe, expect, it } from '@jest/globals';
import EventPermission from '@/lib/permissions/eventPermission/EventPermission';
import { EventStatus, OrganizationMemberRole, OrgStatus } from '#prisma/generated/enums';
import { authOrgFactory } from '../../../../__tests__/factories/auth/authOrg.factory';

const roles = Object.values(OrganizationMemberRole);
const ownEvent = { organizationId: 'org-1' };
const otherEvent = { organizationId: 'org-2' };

function eventWith(status: EventStatus, orgStatus: OrgStatus) {
  return { ...ownEvent, status, organization: { status: orgStatus } };
}

describe('EventPermission', () => {
  describe.each(roles)('as %s', (role) => {
    const actor = authOrgFactory({ orgId: 'org-1', role });

    it("can create, edit and delete their organization's events", () => {
      expect(EventPermission.canCreate(actor)).toBe(true);
      expect(EventPermission.canEdit(ownEvent, actor)).toBe(true);
      expect(EventPermission.canDelete(ownEvent, actor)).toBe(true);
    });

    it("cannot edit or delete another organization's events", () => {
      expect(EventPermission.canEdit(otherEvent, actor)).toBe(false);
      expect(EventPermission.canDelete(otherEvent, actor)).toBe(false);
    });
  });

  it('lets members of several organizations view drafts from any of them', () => {
    const draft = eventWith(EventStatus.DRAFT, OrgStatus.DRAFT);

    expect(EventPermission.canView(draft, { userId: 'user-1', orgIds: ['org-1', 'org-2'] })).toBe(
      true
    );
    expect(EventPermission.canView(draft, { userId: 'user-1', orgIds: ['org-2', 'org-1'] })).toBe(
      true
    );
  });

  describe('viewing as someone outside the organization', () => {
    const outsider = { userId: 'user-2', orgIds: ['org-2', 'org-3'] };
    const noOrganizations = { userId: 'user-3', orgIds: [] };

    // Every combination, so a new status stays hidden until someone decides otherwise.
    const combinations = Object.values(EventStatus).flatMap((status) =>
      Object.values(OrgStatus).map((orgStatus) => ({ status, orgStatus }))
    );

    it.each(combinations)('$status event, $orgStatus organization', ({ status, orgStatus }) => {
      const event = eventWith(status, orgStatus);
      const isPublic = status === EventStatus.PUBLISHED && orgStatus === OrgStatus.VERIFIED;

      expect(EventPermission.canView(event)).toBe(isPublic);
      expect(EventPermission.canView(event, outsider)).toBe(isPublic);
      expect(EventPermission.canView(event, noOrganizations)).toBe(isPublic);
    });
  });
});
