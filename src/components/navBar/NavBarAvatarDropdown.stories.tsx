import { faGear, faUser, faUsers } from '@fortawesome/free-solid-svg-icons';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen, waitFor, within } from 'storybook/test';
import ImageAvatar from '@/components/ui/ImageAvatar/ImageAvatar';
import NavBarAvatarDropdown, { type NavBarDropdownItem } from './NavBarAvatarDropdown';

const accountLinks: NavBarDropdownItem[] = [
  { label: 'Profile', href: '/dashboard', icon: faUser },
  { label: 'Settings', href: '/settings', icon: faGear },
];

const meta = {
  component: NavBarAvatarDropdown,
  args: {
    children: (
      <ImageAvatar
        color="accent"
        variant="soft"
        path={null}
        fallback="JD"
        alt="Profile picture for jane.doe@example.com"
      />
    ),
    links: [
      ...accountLinks,
      {
        label: 'Organizations',
        icon: faUsers,
        subLinks: [
          { label: 'Together Toronto', href: '/dashboard/organizations/org-1' },
          {
            label: 'Riverside Pride and Community Arts Collective',
            href: '/dashboard/organizations/org-2',
          },
        ],
      },
    ],
  },
} satisfies Meta<typeof NavBarAvatarDropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OrganizationsOpen: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Account menu' }));
    // The menus render outside the story's canvas.
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Organizations' }));

    const organization = await screen.findByRole('menuitem', { name: 'Together Toronto' });
    await waitFor(() => expect(organization).toBeVisible());
    await expect(organization).toHaveAttribute('href', '/dashboard/organizations/org-1');
  },
};

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Account menu' }));
    const organizations = await screen.findByRole('group', { name: 'Organizations' });
    await waitFor(() => expect(organizations).toBeVisible());
    await expect(within(organizations).getAllByRole('menuitem')).toHaveLength(2);
  },
};

export const NoOrganizations: Story = {
  args: { links: accountLinks },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Account menu' }));
    await expect(await screen.findByRole('menuitem', { name: 'Settings' })).toBeInTheDocument();
    await expect(screen.queryByRole('menuitem', { name: 'Organizations' })).not.toBeInTheDocument();
  },
};
