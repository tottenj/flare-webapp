import { expect } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/jest-globals';
import type { ReactNode } from 'react';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import OrganizationList from './OrganizationList';

jest.mock('@/lib/services/userContextService/userContextService', () => ({
  UserContextService: { requireNone: jest.fn() },
}));

jest.mock('@heroui/react', () => ({
  Chip: ({ children }: { children?: ReactNode }) => <span>{children}</span>,
}));

const requireNone = UserContextService.requireNone as jest.Mock;

function membership(id: string, orgName: string, status: string) {
  return { role: 'OWNER', organization: { id, orgName, status, locationId: null } };
}

describe('OrganizationList', () => {
  it('links to each workspace and shows its status', async () => {
    requireNone.mockResolvedValue({
      organizationMemberships: [
        membership('org-1', 'Queer Arts', 'DRAFT'),
        membership('org-2', 'Pride Runners', 'VERIFIED'),
      ],
    });

    render(await OrganizationList());

    const draft = screen.getByRole('link', { name: /Queer Arts/ });
    expect(draft).toHaveAttribute('href', '/dashboard/organizations/org-1');
    expect(draft).toHaveTextContent('Draft');

    const verified = screen.getByRole('link', { name: /Pride Runners/ });
    expect(verified).toHaveAttribute('href', '/dashboard/organizations/org-2');
    expect(verified).toHaveTextContent('Verified');
  });

  it('renders nothing when signed out', async () => {
    requireNone.mockResolvedValue(null);

    expect(await OrganizationList()).toBeNull();
  });

  it('renders nothing when the user has no organizations', async () => {
    requireNone.mockResolvedValue({ organizationMemberships: [] });

    expect(await OrganizationList()).toBeNull();
  });
});
