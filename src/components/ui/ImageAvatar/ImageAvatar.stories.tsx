import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import ImageAvatar from './ImageAvatar';

// Every story uses a null path, because a real one requests the picture from storage.
const meta = {
  component: ImageAvatar,
  args: { path: null, fallback: 'T' },
} satisfies Meta<typeof ImageAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoPicture: Story = {};

export const AccentSoft: Story = {
  args: { color: 'accent', variant: 'soft', fallback: 'JD' },
};
