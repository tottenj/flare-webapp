import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { formatEventSchedule } from '../../../utils/formatEventSchedule';
import EventDate from './EventDate';

const startsAt = '2026-11-15T02:00:00.000Z';
const timezone = 'America/Toronto';

const meta = {
  component: EventDate,
  args: {
    schedule: formatEventSchedule(startsAt, '2026-11-15T07:00:00.000Z', timezone),
  },
} satisfies Meta<typeof EventDate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutEndTime: Story = {
  args: { schedule: formatEventSchedule(startsAt, null, timezone) },
};

export const MultiDay: Story = {
  args: { schedule: formatEventSchedule(startsAt, '2026-11-16T22:00:00.000Z', timezone) },
};
