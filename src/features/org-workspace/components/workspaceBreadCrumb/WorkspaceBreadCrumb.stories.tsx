import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import WorkspaceBreadCrumb from './WorkspaceBreadCrumb';

const onPage = (...segments: (string | [string, string])[]) => ({
  nextjs: { navigation: { segments } },
});

const meta = {
  component: WorkspaceBreadCrumb,
  args: { orgNames: { 'org-1': 'Together Toronto' } },
} satisfies Meta<typeof WorkspaceBreadCrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NewEvent: Story = {
  parameters: onPage(['id', 'org-1'], 'events', 'new'),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('New event')).toHaveAttribute('aria-current', 'page');
    await expect(canvas.getByRole('link', { name: 'Events' })).toHaveAttribute(
      'href',
      '/dashboard/organizations/org-1/events'
    );
    await expect(canvas.getByRole('link', { name: 'Together Toronto' })).toHaveAttribute(
      'href',
      '/dashboard/organizations/org-1'
    );
  },
};

export const Section: Story = {
  parameters: onPage(['id', 'org-1'], 'events'),
};

export const Overview: Story = {
  parameters: onPage(['id', 'org-1']),
};

export const NewOrganization: Story = {
  parameters: onPage('new'),
};
