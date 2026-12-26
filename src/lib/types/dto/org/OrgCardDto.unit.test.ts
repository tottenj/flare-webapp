import { mapOrgCardRowToDto, OrgCardRow } from '@/lib/types/dto/org/OrgCardDto';
import { expect } from '@jest/globals';

const row: OrgCardRow = {
  id: 'org-1',
  orgName: 'Queer Arts',
  description: 'Community art nights',
  email: 'org@example.com',
  phone: '+14165550100',
  website: null,
  status: 'PENDING',
  locationId: 'location-1',
  createdAt: new Date('2026-01-01'),
  updatedAt: new Date('2026-01-01'),
  location: { address: '519 Church St, Toronto' },
};

describe('mapOrgCardRowToDto', () => {
  it('keeps only what the card shows', () => {
    expect(mapOrgCardRowToDto(row)).toEqual({
      id: 'org-1',
      orgName: 'Queer Arts',
      location: '519 Church St, Toronto',
    });
  });

  it('allows an organization with no address', () => {
    expect(mapOrgCardRowToDto({ ...row, locationId: null, location: null }).location).toBeNull();
  });
});
