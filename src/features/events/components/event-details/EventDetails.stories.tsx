import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { EventDetailsViewModel } from './mapEventToDetailsViewModel';
import EventDetails from './EventDetails';

const event: EventDetailsViewModel = {
  id: 'event-1',
  title: 'Queer Dance Party',
  description: 'A night of dancing with local DJs.\n\nAll are welcome.',
  tags: ['dance', 'drag', 'live DJ'],
  imageUrl: '/stockEvent.jpg',
  price: { amount: '$20 – $35', currency: 'CAD' },
  ticketLink: 'https://tickets.example.com/event-1',
  canSave: true,
  isSaved: false,
  categoryLabel: 'Nightlife',
  ageLabel: '19+',
  organizer: {
    name: 'Together Toronto',
    description: 'We host community nights across the city.',
    imagePath: null,
  },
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
