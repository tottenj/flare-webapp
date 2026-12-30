import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { EventDetailsViewModel } from './mapEventToDetailsViewModel';
import EventDetails from './EventDetails';

const event: EventDetailsViewModel = {
  title: 'Queer Dance Party',
  imageUrl: '/stockEvent.jpg',
  categoryLabel: 'Nightlife',
  ageLabel: '19+',
  organizerName: 'Together Toronto',
  schedule: {
    monthLabel: 'Nov',
    dayLabel: '14',
    dateLabel: 'Saturday, November 14',
    timeLabel: '9:00 PM – 2:00 AM EST',
  },
  location: {
    address: 'Church St & Wellesley St, Toronto, ON',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Toronto',
  },
};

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

export const LongTitle: Story = {
  args: {
    event: {
      ...event,
      title: 'Midsummer Community Fundraiser and Intergenerational Storytelling Celebration',
    },
  },
};
