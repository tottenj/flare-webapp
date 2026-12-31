import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, screen } from 'storybook/test';
import PriceTypeSelect from './PriceTypeSelect';

const meta = {
  component: PriceTypeSelect,
  args: { onChange: fn() },
} satisfies Meta<typeof PriceTypeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NothingChosen: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Price type/ }));
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: 'Pay What You Can' }));
    await expect(args.onChange).toHaveBeenCalledWith('PWYC');
  },
};

export const Chosen: Story = {
  args: { value: 'FREE' },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: 'Price type is required' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Price type is required')).toBeVisible();
  },
};
