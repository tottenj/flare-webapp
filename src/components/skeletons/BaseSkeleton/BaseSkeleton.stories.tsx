import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import BaseSkeleton from './BaseSkeleton';

const meta = {
  title: 'UI/Skeletons/BaseSkeleton',
  component: BaseSkeleton,
  args: { className: 'w-48 h-48' },
} satisfies Meta<typeof BaseSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
