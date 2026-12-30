import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import EventPoster from './EventPoster';

const meta = {
  component: EventPoster,
  args: { title: 'Queer Dance Party', imageUrl: '/stockEvent.jpg', className: 'w-70' },
} satisfies Meta<typeof EventPoster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
