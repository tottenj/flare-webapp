import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import SaveEventButtonPresentational from './SaveEventButtonPresentational';

const meta = {
  title: 'Buttons/Save Event Button',
  component: SaveEventButtonPresentational,
  args: {
    filled: true,
    disabled: false,
    onClickAction: fn(),
  },
} satisfies Meta<typeof SaveEventButtonPresentational>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Remove from saved events' });
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(button);
    await expect(args.onClickAction).toHaveBeenCalledOnce();
  },
};

export const Unsaved: Story = {
  args: { filled: false },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save event' });
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(button);
    await expect(args.onClickAction).toHaveBeenCalledOnce();
  },
};

export const SavedDisabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
};

export const UnsavedDisabled: Story = {
  args: { filled: false, disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
};
