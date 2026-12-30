import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen, waitFor, within } from 'storybook/test';
import PageHeading from '@/components/ui/PageHeading/PageHeading';
import EventEditor from './EventEditor';

const meta = {
  component: EventEditor,
  args: {
    title: 'New event',
    backHref: '/dashboard/organizations/org-1/events',
    form: <PageHeading headingSize="md">Create your event.</PageHeading>,
    preview: <p className="text-muted text-sm">Your event preview will appear here.</p>,
  },
} satisfies Meta<typeof EventEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SideBySide: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Back to events' })).toHaveAttribute(
      'href',
      '/dashboard/organizations/org-1/events'
    );
    await expect(canvas.getByRole('button', { name: 'Save draft' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Publish' })).toBeDisabled();
  },
};

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
};

export const PhonePreviewOpen: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Preview event' }));
    // The drawer renders outside the story's canvas.
    const drawer = await screen.findByRole('dialog', { name: 'Event preview' });
    await waitFor(() => expect(drawer).toBeVisible());
    await expect(within(drawer).getByText('Your event preview will appear here.')).toBeVisible();
  },
};
