import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { EventDto } from '@/lib/schemas/event/eventDtoSchema';
import EventList from './EventList';
import EventListSkeleton from './EventListSkeleton';

const triviaNight: EventDto = {
  id: '1',
  title: 'Queer Trivia Night',
  category: 'SOCIAL',
  description: 'Join us for games, laughs, and community vibes.',
  ageRestriction: 'ALL_AGES',
  status: 'PUBLISHED',
  imagePath: null,
  startsAt: '2026-02-15T19:00:00Z',
  endsAt: null,
  timezone: 'America/Toronto',
  organization: { id: 'org_123', name: 'Rainbow Collective' },
  location: { address: 'The Opera House, Toronto, ON', placeId: null },
  pricing: { type: 'FREE', minCents: null, maxCents: null },
  tags: [],
  ticketLink: null,
};

const events: EventDto[] = [
  triviaNight,
  {
    ...triviaNight,
    id: '2',
    title: 'Drag Bingo',
    category: 'CULTURE_ARTS',
    description: 'Prizes, laughs, and fabulous performances.',
    ageRestriction: 'AGE_18_PLUS',
    startsAt: '2026-02-18T20:00:00Z',
  },
  {
    ...triviaNight,
    id: '3',
    title: 'Community Dance Party',
    category: 'WELLNESS',
    description: 'Dance the night away with the community.',
    ageRestriction: 'AGE_19_PLUS',
    startsAt: '2026-02-20T22:00:00Z',
  },
];

const meta = {
  title: 'Events/Event List',
  component: EventList,
  tags: ['autodocs'],
  args: { events },
} satisfies Meta<typeof EventList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutDescriptions: Story = {
  args: { withDescription: false },
};

export const Loading: Story = {
  render: () => <EventListSkeleton />,
};
