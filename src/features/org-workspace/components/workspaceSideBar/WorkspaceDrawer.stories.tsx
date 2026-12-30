import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen, waitFor, within } from 'storybook/test';
import OrgSwitcherSkeleton from './OrgSwitcherSkeleton';
import WorkspaceDrawer from './WorkspaceDrawer';

const meta = {
  component: WorkspaceDrawer,
  args: {
    organization: (
      <div>
        <p className="text-muted text-xs font-medium">Organization</p>
        <p className="text-foreground truncate text-sm font-semibold">Together Toronto</p>
      </div>
    ),
  },
  parameters: {
    nextjs: {
      navigation: {
        pathname: '/dashboard/organizations/org-1/events',
        segments: ['events', ['id', 'org-1']],
      },
    },
  },
} satisfies Meta<typeof WorkspaceDrawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Together Toronto')).toBeVisible();
    await expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  },
};

export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open organization menu' }));
    // The drawer renders outside the story's canvas.
    const drawer = await screen.findByRole('dialog', { name: 'Organization menu' });
    await waitFor(() => expect(drawer).toBeVisible());
    await expect(within(drawer).getByText('Together Toronto')).toBeVisible();
    await expect(within(drawer).getByRole('link', { name: 'Events' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    await expect(within(drawer).getByRole('link', { name: 'Overview' })).toHaveAttribute(
      'href',
      '/dashboard/organizations/org-1'
    );
  },
};

export const ClosesAfterChoosingSection: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open organization menu' }));
    await userEvent.click(await screen.findByRole('link', { name: 'Overview' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  },
};

export const LoadingOrganization: Story = {
  args: { organization: <OrgSwitcherSkeleton /> },
};
