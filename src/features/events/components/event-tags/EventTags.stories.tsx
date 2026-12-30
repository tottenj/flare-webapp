import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import EventTags from './EventTags';

const meta = {
  component: EventTags,
  args: { tags: ['dance', 'drag', 'live DJ'] },
} satisfies Meta<typeof EventTags>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
