import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import EventCategorySelect from './EventCategorySelect';

const meta = {
  title: 'Inputs/Selects/Event Category Select',
  component: EventCategorySelect,
  args: { onChange: fn() },
} satisfies Meta<typeof EventCategorySelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByLabelText('Event Category');
    await userEvent.selectOptions(select, 'SOCIAL');
    await expect(args.onChange).toHaveBeenLastCalledWith('SOCIAL');

    await userEvent.selectOptions(select, 'All categories');
    await expect(args.onChange).toHaveBeenLastCalledWith(null);
  },
};

// A required select has no "All categories" option.
export const Required: Story = {
  args: { required: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Event Category')).toBeRequired();
    await expect(canvas.queryByRole('option', { name: 'All categories' })).not.toBeInTheDocument();
  },
};
