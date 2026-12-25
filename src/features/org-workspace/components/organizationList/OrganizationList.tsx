import { Chip } from '@heroui/react';
import Link from 'next/link';
import type { ComponentProps } from 'react';
import { workspaceBasePath } from '@/features/org-workspace/lib/workspaceNavItems';
import {
  UserContextService,
  type OrganizationMembership,
} from '@/lib/services/userContextService/userContextService';

type OrgStatus = OrganizationMembership['organization']['status'];

const STATUS_CHIP: Record<
  OrgStatus,
  { label: string; color: ComponentProps<typeof Chip>['color'] }
> = {
  DRAFT: { label: 'Draft', color: 'default' },
  PENDING: { label: 'In review', color: 'warning' },
  VERIFIED: { label: 'Verified', color: 'success' },
  REJECTED: { label: 'Not approved', color: 'danger' },
};

/**
 * Reads the session, so always render inside <Suspense>.
 * Renders nothing when the user has no organizations.
 */
export default async function OrganizationList() {
  const ctx = await UserContextService.requireNone();
  if (!ctx || ctx.organizationMemberships.length === 0) return null;

  return (
    <ul
      aria-label="Your organizations"
      className="border-separator divide-separator min-w-0 divide-y border-t"
    >
      {ctx.organizationMemberships.map(({ organization }) => {
        const { label, color } = STATUS_CHIP[organization.status];

        return (
          <li key={organization.id}>
            <Link
              href={workspaceBasePath(organization.id)}
              className="hover:text-accent focus-visible:outline-accent flex items-center justify-between gap-4 py-3 transition-colors focus-visible:outline-2 motion-reduce:transition-none"
            >
              <span className="min-w-0 truncate font-medium">{organization.orgName}</span>
              <Chip color={color} size="sm" variant="soft" className="shrink-0">
                {label}
              </Chip>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
