import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { storyEvent as event } from '../event-details/eventDetailsStoryData';
import EventPage from './EventPage';

const meta = {
  component: EventPage,
  parameters: { layout: 'fullscreen' },
  args: { event },
} satisfies Meta<typeof EventPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithPoster: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent(event.title);
    await expect(canvas.getByRole('heading', { name: 'About' })).toBeInTheDocument();
    await expect(canvas.getByRole('heading', { name: 'Organizer' })).toBeInTheDocument();
  },
};

export const WithoutPoster: Story = {
  args: { event: { ...event, imageUrl: null } },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole('button', { name: 'View full poster' })
    ).not.toBeInTheDocument();
  },
};

export const LongTitle: Story = {
  args: {
    event: {
      ...event,
      title: 'Midsummer Community Fundraiser and Intergenerational Storytelling Celebration',
    },
  },
};

export const MinimalDetails: Story = {
  args: {
    event: {
      ...event,
      tags: [],
      location: null,
      ticketLink: null,
      price: { amount: 'Free', currency: null },
      organizer: { ...event.organizer, description: '', website: null },
    },
  },
};
