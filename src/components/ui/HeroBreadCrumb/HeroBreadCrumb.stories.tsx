import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import HeroBreadCrumb from './HeroBreadCrumb';

const meta = {
  component: HeroBreadCrumb,
  args: {
    items: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Riverside Pride', href: '/dashboard/organizations/org-1' },
      { label: 'Events', href: '/dashboard/organizations/org-1/events' },
    ],
    current: 'New event',
  },
} satisfies Meta<typeof HeroBreadCrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Events' })).toHaveAttribute(
      'href',
      '/dashboard/organizations/org-1/events'
    );
    await expect(canvas.getByText('New event')).toHaveAttribute('aria-current', 'page');
    await expect(canvas.queryByRole('link', { name: 'New event' })).not.toBeInTheDocument();

    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: 'Dashboard' })).toHaveFocus();
  },
};

export const OneLevel: Story = {
  args: {
    items: [{ label: 'Dashboard', href: '/dashboard' }],
    current: 'Settings',
  },
};

// Long names wrap instead of making a phone screen scroll sideways.
export const LongNamesOnPhone: Story = {
  args: {
    items: [
      { label: 'Dashboard', href: '/dashboard' },
      {
        label: 'Riverside Pride and Community Arts Collective of Greater Toronto',
        href: '/dashboard/organizations/org-1',
      },
    ],
    current: 'Summer closing party with live music and dancing',
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
};
