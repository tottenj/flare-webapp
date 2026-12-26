import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import ProfilePictureSkeleton from './ProfilePictureSkeleton';

const meta = {
  title: 'UI/Skeletons/ProfilePictureSkeleton',
  component: ProfilePictureSkeleton,
  args: { size: 40 },
} satisfies Meta<typeof ProfilePictureSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
