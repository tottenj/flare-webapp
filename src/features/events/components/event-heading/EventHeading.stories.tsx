import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { storyEvent } from '../event-details/eventDetailsStoryData';
import EventHeading from './EventHeading';

const meta = {
  component: EventHeading,
  args: { event: storyEvent },
  decorators: [
    (Story) => (
      <div className="bg-flare-event-header p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EventHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
