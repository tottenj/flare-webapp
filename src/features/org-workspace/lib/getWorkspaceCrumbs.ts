import { workspaceHref, workspaceNavItems } from './workspaceNavItems';

type WorkspaceCrumbs = {
  items: { label: string; href: string }[];
  current: string;
};

// Pages below a section, by their path under /dashboard/organizations/[id].
const SUBPAGE_LABELS: Record<string, string> = {
  'events/new': 'New event',
};

/**
 * Builds the breadcrumb for a page under /dashboard/organizations from its path segments.
 * Returns null for a page it has no name for, so a new page needs its label added here.
 */
export function getWorkspaceCrumbs(
  segments: string[],
  orgNames: Record<string, string>
): WorkspaceCrumbs | null {
  const dashboard = { label: 'Dashboard', href: '/dashboard' };
  const [orgId, section, ...rest] = segments;

  if (!orgId) return null;
  if (orgId === 'new') return { items: [dashboard], current: 'New organization' };

  const orgName = orgNames[orgId];
  if (!orgName) return null;
  if (!section) return { items: [dashboard], current: orgName };

  const sectionLabel = workspaceNavItems.find(({ segment }) => segment === section)?.label;
  if (!sectionLabel) return null;

  const organization = { label: orgName, href: workspaceHref(orgId, '') };
  if (rest.length === 0) return { items: [dashboard, organization], current: sectionLabel };

  const subpageLabel = SUBPAGE_LABELS[[section, ...rest].join('/')];
  if (!subpageLabel) return null;

  return {
    items: [dashboard, organization, { label: sectionLabel, href: workspaceHref(orgId, section) }],
    current: subpageLabel,
  };
}
