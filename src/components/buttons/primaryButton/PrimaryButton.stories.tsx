import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import PrimaryButton from './PrimaryButton';

const meta = {
  title: 'Buttons/Primary Button',
  component: PrimaryButton,
  args: {
    text: 'Submit',
    size: 'small',
    click: fn(),
  },
} satisfies Meta<typeof PrimaryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await expect(args.click).toHaveBeenCalledOnce();
  },
};

// A disabled button shows a loader in place of its text.
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
    await expect(canvas.queryByText('Submit')).not.toBeInTheDocument();
  },
};

export const Full: Story = {
  args: { size: 'full' },
};
