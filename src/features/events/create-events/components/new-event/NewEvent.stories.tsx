import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen, waitFor, within } from 'storybook/test';
import NewEvent from './NewEvent';

const meta = {
  component: NewEvent,
  args: {
    organizerName: 'Together Toronto',
    backHref: '/dashboard/organizations/org-1/events',
  },
} satisfies Meta<typeof NewEvent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  play: async ({ canvas }) => {
    const preview = within(canvas.getByRole('region', { name: 'Live preview' }));
    await expect(preview.getByRole('heading', { name: 'Your event name' })).toBeVisible();
    await expect(preview.getByText('Together Toronto')).toBeVisible();
  },
};

export const PreviewFollowsForm: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Event name'), 'Queer Dance Party');
    await userEvent.type(
      canvas.getByLabelText('Description'),
      'A night for dancing.{Enter}{Enter}Come solo or bring your people.'
    );

    const preview = within(canvas.getByRole('region', { name: 'Live preview' }));
    await expect(preview.getByRole('heading', { name: 'Queer Dance Party' })).toBeVisible();
    await expect(preview.getByRole('tabpanel')).toHaveTextContent(
      'A night for dancing. Come solo or bring your people.'
    );
  },
};

export const PhonePreview: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Event name'), 'Queer Dance Party');
    await userEvent.click(canvas.getByRole('button', { name: 'Preview event' }));
    // The drawer renders outside the story's canvas.
    const drawer = await screen.findByRole('dialog', { name: 'Event preview' });
    await waitFor(() =>
      expect(within(drawer).getByRole('heading', { name: 'Queer Dance Party' })).toBeVisible()
    );
  },
};
