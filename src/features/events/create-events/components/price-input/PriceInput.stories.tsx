import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import PriceInput from './PriceInput';

const meta = {
  component: PriceInput,
  args: { label: 'Price', onChange: fn() },
} satisfies Meta<typeof PriceInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByLabelText('Price (CAD)'));
    await userEvent.keyboard('12.5');
    await userEvent.tab();
    await expect(args.onChange).toHaveBeenLastCalledWith(12.5);
  },
};

export const FilledIn: Story = {
  args: { value: 12.5 },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Price (CAD)')).toHaveValue('$12.50');
  },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: 'Enter a price' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Enter a price')).toBeVisible();
  },
};
