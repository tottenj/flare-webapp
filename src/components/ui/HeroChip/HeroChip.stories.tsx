import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { TAG_COLORS, tagClasses } from '@/lib/types/TagColour';
import HeroChip from './HeroChip';

const meta = {
  title: 'UI/Hero Chip',
  component: HeroChip,
  args: { children: 'Community' },
} satisfies Meta<typeof HeroChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Removable: Story = {
  args: { onClose: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove filter' }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
};

export const AllTagColors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {TAG_COLORS.map((color) => (
        <HeroChip key={color} className={tagClasses(color)}>
          {color}
        </HeroChip>
      ))}
    </div>
  ),
};
