import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { storyEvent } from '../event-details/eventDetailsStoryData';
import EventOrganizer from './EventOrganizer';

const meta = {
  component: EventOrganizer,
  args: { organizer: storyEvent.organizer },
} satisfies Meta<typeof EventOrganizer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithPicture: Story = {
  args: { organizer: { ...storyEvent.organizer, imageUrl: '/stockEvent.jpg' } },
};

export const WithoutWebsite: Story = {
  args: { organizer: { ...storyEvent.organizer, website: null } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link')).not.toBeInTheDocument();
  },
};
