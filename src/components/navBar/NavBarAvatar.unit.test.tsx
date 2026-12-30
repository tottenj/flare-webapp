import { useMediaQuery } from '@heroui/react';
import { fireEvent, render, screen } from '@testing-library/react';
import type { ComponentProps, ReactNode } from 'react';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import { signOutUser } from '@/lib/firebase/auth/signOutUser';
import NavBarAvatar from './NavBarAvatar';

jest.mock('@/lib/services/userContextService/userContextService', () => ({
  UserContextService: { getContext: jest.fn() },
}));

jest.mock('@/lib/services/imageService/ImageService', () => ({
  __esModule: true,
  default: { getDownloadUrl: jest.fn() },
}));

jest.mock('@/lib/firebase/auth/signOutUser', () => ({ signOutUser: jest.fn() }));
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), refresh: jest.fn() }),
}));

jest.mock('@heroui/react', () => {
  const Part = ({ children }: { children?: ReactNode }) => <div>{children}</div>;
  const Trigger = (props: ComponentProps<'button'>) => <button {...props} />;
  const Menu = ({ children }: { children?: ReactNode }) => <div role="menu">{children}</div>;
  type ItemProps = { children?: ReactNode; href?: string; onAction?: () => void };
  const Item = ({ children, href, onAction }: ItemProps) =>
    href ? (
      <a role="menuitem" href={href}>
        {children}
      </a>
    ) : (
      <div role="menuitem" onClick={onAction}>
        {children}
      </div>
    );

  return {
    Avatar: Object.assign(Part, { Image: 'img', Fallback: Part }),
    Dropdown: Object.assign(Part, {
      Trigger,
      Popover: Part,
      Menu,
      Item,
      Section: Part,
      SubmenuTrigger: Part,
      SubmenuIndicator: Part,
    }),
    Header: Part,
    useMediaQuery: jest.fn(() => false),
  };
});

describe('NavBarAvatar', () => {
  it('renders the signed-in avatar inside the account trigger', async () => {
    jest.mocked(UserContextService.getContext).mockResolvedValue({
      user: { email: 'jane.doe@example.com', profilePic: null },
      organizationMemberships: [],
    } as unknown as Awaited<ReturnType<typeof UserContextService.getContext>>);

    render(await NavBarAvatar());

    expect(screen.queryByText('Organizations')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Account menu' })).toHaveTextContent('JD');
    expect(screen.getByText('Your Account')).not.toHaveAttribute('aria-disabled');
    expect(screen.getByRole('menu')).not.toContainElement(screen.getByText('Your Account'));
    const profile = screen.getByRole('menuitem', { name: 'Profile' });
    expect(profile).toHaveAttribute('href', '/dashboard');
    expect(profile.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('menuitem', { name: 'Settings' })).toHaveAttribute('href', '/settings');
    for (const label of ['Profile', 'Settings', 'Sign out']) {
      const row = screen.getByText(label).parentElement;
      expect(row).toHaveClass('flex', 'items-center', 'gap-2');
      expect(row?.querySelector('svg')?.parentElement).toHaveClass('w-4', 'shrink-0');
    }
    fireEvent.click(screen.getByText('Sign out'));
    expect(signOutUser).toHaveBeenCalledWith(
      expect.objectContaining({ push: expect.any(Function), refresh: expect.any(Function) })
    );
  });

  it.each([
    ['in a submenu on larger screens', false],
    ['in the menu itself on phones', true],
  ])('links to each of the user’s organizations %s', async (_label, isPhone) => {
    jest.mocked(useMediaQuery).mockReturnValue(isPhone);
    jest.mocked(UserContextService.getContext).mockResolvedValue({
      user: { email: 'jane.doe@example.com', profilePic: null },
      organizationMemberships: [
        { organization: { id: 'org-1', orgName: 'Together Toronto' } },
        { organization: { id: 'org-2', orgName: 'Riverside Pride' } },
      ],
    } as unknown as Awaited<ReturnType<typeof UserContextService.getContext>>);

    render(await NavBarAvatar());

    expect(screen.getByText('Organizations')).toBeInTheDocument();
    expect(screen.getAllByRole('menu')).toHaveLength(isPhone ? 1 : 2);
    expect(screen.getByRole('menuitem', { name: 'Together Toronto' })).toHaveAttribute(
      'href',
      '/dashboard/organizations/org-1'
    );
    expect(screen.getByRole('menuitem', { name: 'Riverside Pride' })).toHaveAttribute(
      'href',
      '/dashboard/organizations/org-2'
    );
  });

  it('renders the anonymous avatar without a dropdown', async () => {
    jest.mocked(UserContextService.getContext).mockResolvedValue(null);

    render(await NavBarAvatar());

    expect(screen.queryByRole('button', { name: 'Account menu' })).not.toBeInTheDocument();
  });
});
