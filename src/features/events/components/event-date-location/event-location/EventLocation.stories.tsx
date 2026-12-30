import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import EventLocation from './EventLocation';

const meta = {
  component: EventLocation,
  args: {
    location: {
      address: 'Church St & Wellesley St, Toronto, ON',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Toronto',
    },
  },
} satisfies Meta<typeof EventLocation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongAddress: Story = {
  args: {
    location: {
      address:
        'The 519 Community Centre, Second Floor Ballroom, 519 Church Street, Toronto, Ontario M4Y 2C9, Canada',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=519+Church+St+Toronto',
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
};
