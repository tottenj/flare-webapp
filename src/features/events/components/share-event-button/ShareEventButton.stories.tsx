import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import ShareEventButton from './ShareEventButton';

const meta = {
  component: ShareEventButton,
  args: { title: 'Queer Dance Party' },
} satisfies Meta<typeof ShareEventButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sharing itself is covered by the unit test: it opens the device's own share menu.
export const Default: Story = {};
