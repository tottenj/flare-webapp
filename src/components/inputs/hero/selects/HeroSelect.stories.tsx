import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import HeroSelect from './HeroSelect';

const meta = {
  title: 'Inputs/Selects/HeroSelect',
  component: HeroSelect,
  args: {
    label: 'Choose something',
    onChange: fn(),
    children: (
      <>
        <HeroSelect.Item value="one">Child One</HeroSelect.Item>
        <HeroSelect.Item value="two">Child Two</HeroSelect.Item>
      </>
    ),
  },
} satisfies Meta<typeof HeroSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByLabelText('Choose something');
    await userEvent.selectOptions(select, 'Child Two');
    await expect(select).toHaveValue('two');
    await expect(args.onChange).toHaveBeenCalledOnce();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Choose something')).toBeDisabled();
  },
};
