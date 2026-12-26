import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import SaveEventButtonPresentational from '@/components/buttons/saveEventButton/SaveEventButtonPresentational';
import EventListCardPresentational from './EventListCardPresentational';
import EventListCardSkeleton from './EventListCardSkeleton';

const meta = {
  title: 'Events/Event List Card',
  component: EventListCardPresentational,
  tags: ['autodocs'],
  args: {
    eventId: 'event-123',
    title: 'Queer Trivia Night',
    category: 'SOCIAL',
    description: 'Join us for games, laughs, and community vibes.',
    ageRestriction: 'ALL_AGES',
    startDate: '2026-02-16T00:00:00Z',
    timezone: 'America/Toronto',
  },
} satisfies Meta<typeof EventListCardPresentational>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Queer Trivia Night' })).toHaveAttribute(
      'href',
      expect.stringContaining('/event/event-123')
    );
  },
};

export const WithoutDescription: Story = {
  args: { description: undefined },
};

export const Loading: Story = {
  render: () => <EventListCardSkeleton />,
};

// The actions appear when you hover over the card.
export const WithActions: Story = {
  args: {
    actions: <SaveEventButtonPresentational filled={false} onClickAction={fn()} />,
  },
};
