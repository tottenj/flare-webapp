import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import EventCardPresentational, { type EventCardViewModel } from './EventCardPresentational';
import EventCardSkeleton from './EventCardSkeleton';

const sampleEvent: EventCardViewModel = {
  id: 'event1',
  title: 'Sample Event Title',
  organizerName: 'Sample Organizer',
  imageUrl: '/stockEvent.jpg',
  tags: ['Drag', 'Community'],

  startDateLabel: 'Saturday, Mar. 12',
  startTimeLabel: '7:00 – 11:00 PM',
  timezoneLabel: 'EST',

  locationLabel: 'The Opera House, Toronto, ON',
  priceLabel: '$25.00',
  ageRestrictionLabel: '19+',

  description:
    "Join us for a fabulous drag night with performances, dancing, and community celebration. Don't miss the fiercest queens and the hottest beats in town!",
  canSave: true,
  isSaved: false,
};

const meta = {
  title: 'Events/Event Card',
  component: EventCardPresentational,
  tags: ['autodocs'],
  args: { event: sampleEvent },
  decorators: [
    (Story) => (
      <div className="max-w-5xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EventCardPresentational>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = {
  render: () => <EventCardSkeleton />,
};

export const RealFlyer: Story = {
  args: {
    event: {
      id: 'event2',
      title: 'Drag Bingo - Love Edition',
      organizerName: 'TroyBoy Entertainment',
      imageUrl: '/sampleEvent2.jpg',
      tags: ['Drag', '19+'],

      startDateLabel: 'Friday, Feb. 13th',
      startTimeLabel: '9:00 – 11:00 PM',
      timezoneLabel: 'PST',

      locationLabel: 'Palmerston Legion Br. 409',
      priceLabel: '$15.00',
      ageRestrictionLabel: 'All Ages',

      description:
        'Welcome to the funnest Drag Night possible! Drag Bingo ft. TroyBoy Entertainment — prizes, laughs, and community vibes while raising money for Minto Pride!',

      ticketLink: 'https://example.com/tickets',
      canSave: true,
      isSaved: false,
    },
  },
};

export const FlyerOpened: Story = {
  parameters: {
    // Keeps the open dialog from covering the docs page.
    docs: { story: { inline: false, height: '600px' } },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('img', { name: sampleEvent.title }));
    await expect(canvas.getByRole('dialog')).toBeVisible();
  },
};

export const NoImage: Story = {
  args: { event: { ...sampleEvent, imageUrl: null } },
};

export const SavingUnavailable: Story = {
  args: { event: { ...sampleEvent, canSave: false } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: /saved? event/i })).not.toBeInTheDocument();
  },
};
