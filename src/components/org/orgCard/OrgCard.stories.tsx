import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import OrgCard from './OrgCard';

const meta = {
  title: 'Organizations/Org Card',
  component: OrgCard,
  args: {
    name: 'Flare Community Center',
    location: 'Chicago, IL',
    href: '/admin/org/org_123',
  },
} satisfies Meta<typeof OrgCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /Flare Community Center/ })).toHaveAttribute(
      'href',
      '/admin/org/org_123'
    );
  },
};

export const NotLinked: Story = {
  args: { href: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link')).not.toBeInTheDocument();
  },
};

export const WithoutLocation: Story = {
  args: { location: null },
};
