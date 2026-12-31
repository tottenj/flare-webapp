import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, screen } from 'storybook/test';
import EventCategorySelect from './EventCategorySelect';

const meta = {
  component: EventCategorySelect,
  args: { onChange: fn() },
} satisfies Meta<typeof EventCategorySelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NothingChosen: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Category/ }));
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: 'Culture & Arts' }));
    await expect(args.onChange).toHaveBeenCalledWith('CULTURE_ARTS');
  },
};

export const Chosen: Story = {
  args: { value: 'NIGHTLIFE' },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: 'Category is required' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Category is required')).toBeVisible();
  },
};
