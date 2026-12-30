import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, waitFor } from 'storybook/test';
import EventDetails from '@/features/events/components/event-details/EventDetails';
import { storyEvent } from '@/features/events/components/event-details/eventDetailsStoryData';
import DevicePreview from './DevicePreview';

const meta = {
  component: DevicePreview,
  args: { children: <EventDetails event={{ ...storyEvent, tags: [] }} /> },
  // About as wide as the preview panel beside the form.
  decorators: [
    (Story) => (
      <div className="max-w-160">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DevicePreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radio', { name: 'Desktop' })).toBeChecked();
    // Beside the poster, the way a wide screen shows it.
    await waitFor(() =>
      expect(
        canvas.getByRole('heading', { level: 1 }).getBoundingClientRect().left
      ).toBeGreaterThan(canvas.getByRole('img').getBoundingClientRect().right)
    );
  },
};

export const Mobile: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Mobile' }));
    // Below the poster, the way a phone shows it.
    await waitFor(() =>
      expect(canvas.getByRole('heading', { level: 1 }).getBoundingClientRect().top).toBeGreaterThan(
        canvas.getByRole('img').getBoundingClientRect().bottom
      )
    );
  },
};
