import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import ProfilePicture from './ProfilePicture';
import ProfilePictureSkeleton from './ProfilePictureSkeleton';

const meta = {
  title: 'UI/Profile Picture',
  component: ProfilePicture,
  args: { size: 200 },
} satisfies Meta<typeof ProfilePicture>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithPhoto: Story = {
  args: { src: '/stockEvent.jpg' },
};

export const Loading: Story = {
  render: ({ size }) => <ProfilePictureSkeleton size={size} />,
};
