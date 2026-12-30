import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import HeroToggleButtonGroup from './HeroToggleButtonGroup';

const meta = {
  component: HeroToggleButtonGroup,
  args: {
    'aria-label': 'Ticket price',
    selectionMode: 'single',
    disallowEmptySelection: true,
    defaultSelectedKeys: ['free'],
    onSelectionChange: fn(),
    children: (
      <>
        <HeroToggleButtonGroup.Button id="free">Free</HeroToggleButtonGroup.Button>
        <HeroToggleButtonGroup.Button id="fixed">One price</HeroToggleButtonGroup.Button>
        <HeroToggleButtonGroup.Button id="range">Price range</HeroToggleButtonGroup.Button>
      </>
    ),
  },
} satisfies Meta<typeof HeroToggleButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'One price' }));
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith(new Set(['fixed']));
    await expect(canvas.getByRole('radio', { name: 'One price' })).toBeChecked();
    await expect(canvas.getByRole('radio', { name: 'Free' })).not.toBeChecked();
  },
};

export const FullWidth: Story = {
  args: { fullWidth: true },
};

export const Disabled: Story = {
  args: { isDisabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radio', { name: 'Free' })).toBeDisabled();
  },
};
