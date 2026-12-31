import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, screen } from 'storybook/test';
import AgeRestrictionSelect from './AgeRestrictionSelect';

const meta = {
  component: AgeRestrictionSelect,
  args: { onChange: fn() },
} satisfies Meta<typeof AgeRestrictionSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NothingChosen: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Age restriction/ }));
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: '19+' }));
    await expect(args.onChange).toHaveBeenCalledWith('AGE_19_PLUS');
  },
};

export const Chosen: Story = {
  args: { value: 'ALL_AGES' },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: 'Age restriction is required' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Age restriction is required')).toBeVisible();
  },
};
