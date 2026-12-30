import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import EventPageSkeleton from './EventPageSkeleton';

const meta = {
  component: EventPageSkeleton,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof EventPageSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
