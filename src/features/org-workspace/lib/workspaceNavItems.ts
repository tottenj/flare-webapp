export type WorkspaceNavItem = {
  label: string;
  /** Path segment under /dashboard/organizations/[id]. Empty string is the overview. */
  segment: string;
};

export const workspaceNavItems: readonly WorkspaceNavItem[] = [
  { label: 'Overview', segment: '' },
  { label: 'Events', segment: 'events' },
  { label: 'Profile', segment: 'profile' },
  { label: 'Members', segment: 'members' },
  { label: 'Settings', segment: 'settings' },
];

export function workspaceBasePath(orgId: string) {
  return `/dashboard/organizations/${encodeURIComponent(orgId)}`;
}

export function workspaceHref(orgId: string, segment: string) {
  const base = workspaceBasePath(orgId);
  return segment ? `${base}/${segment}` : base;
}
