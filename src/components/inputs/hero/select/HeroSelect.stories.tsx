import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, screen } from 'storybook/test';
import HeroSelect from './HeroSelect';

const meta = {
  component: HeroSelect,
  args: {
    label: 'City',
    placeholder: 'Select a city',
    options: [
      { value: 'toronto', label: 'Toronto' },
      { value: 'montreal', label: 'Montréal' },
      { value: 'vancouver', label: 'Vancouver' },
    ],
    onChange: fn(),
  },
} satisfies Meta<typeof HeroSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NothingChosen: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /City/ }));
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: 'Montréal' }));
    await expect(args.onChange).toHaveBeenCalledWith('montreal');
  },
};

export const Chosen: Story = {
  args: { value: 'toronto' },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: 'City is required' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('City is required')).toBeVisible();
  },
};
