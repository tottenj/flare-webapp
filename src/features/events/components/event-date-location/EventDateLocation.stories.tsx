import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { formatEventSchedule } from '../../utils/formatEventSchedule';
import EventDateLocation from './EventDateLocation';

const startsAt = '2026-11-15T02:00:00.000Z';
const timezone = 'America/Toronto';

const meta = {
  component: EventDateLocation,
  args: {
    schedule: formatEventSchedule(startsAt, '2026-11-15T07:00:00.000Z', timezone),
    location: {
      address: 'Church St & Wellesley St, Toronto, ON',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Toronto',
    },
  },
} satisfies Meta<typeof EventDateLocation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutEndTime: Story = {
  args: { schedule: formatEventSchedule(startsAt, null, timezone) },
};

export const MultiDay: Story = {
  args: { schedule: formatEventSchedule(startsAt, '2026-11-16T22:00:00.000Z', timezone) },
};

export const WithoutLocation: Story = {
  args: { location: null },
};
