import { getWorkspaceCrumbs } from './getWorkspaceCrumbs';

const orgNames = { 'org-1': 'Riverside Pride' };
const dashboard = { label: 'Dashboard', href: '/dashboard' };
const organization = { label: 'Riverside Pride', href: '/dashboard/organizations/org-1' };

describe('getWorkspaceCrumbs', () => {
  it('names the new organization page', () => {
    expect(getWorkspaceCrumbs(['new'], orgNames)).toEqual({
      items: [dashboard],
      current: 'New organization',
    });
  });

  it('ends with the organization on its overview', () => {
    expect(getWorkspaceCrumbs(['org-1'], orgNames)).toEqual({
      items: [dashboard],
      current: 'Riverside Pride',
    });
  });

  it('links to the organization from a section', () => {
    expect(getWorkspaceCrumbs(['org-1', 'events'], orgNames)).toEqual({
      items: [dashboard, organization],
      current: 'Events',
    });
  });

  it('links to the section from a page below it', () => {
    expect(getWorkspaceCrumbs(['org-1', 'events', 'new'], orgNames)).toEqual({
      items: [
        dashboard,
        organization,
        { label: 'Events', href: '/dashboard/organizations/org-1/events' },
      ],
      current: 'New event',
    });
  });

  it.each([
    ['an organization the user is not in', ['org-2']],
    ['an unknown section', ['org-1', 'nope']],
    ['an unknown page below a section', ['org-1', 'events', 'nope']],
    ['no page at all', []],
  ])('returns null for %s', (_label, segments) => {
    expect(getWorkspaceCrumbs(segments, orgNames)).toBeNull();
  });
});
