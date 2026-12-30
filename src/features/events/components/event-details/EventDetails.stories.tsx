import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import EventDetails from './EventDetails';
import { storyEvent as event } from './eventDetailsStoryData';

const meta = {
  component: EventDetails,
  args: { event },
} satisfies Meta<typeof EventDetails>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithPoster: Story = {};

export const WithoutPoster: Story = {
  args: { event: { ...event, imageUrl: null } },
};

export const WithoutTags: Story = {
  args: { event: { ...event, tags: [] } },
};

export const LongTitle: Story = {
  args: {
    event: {
      ...event,
      title: 'Midsummer Community Fundraiser and Intergenerational Storytelling Celebration',
    },
  },
};
