import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import MainModal from './MainModal';

const meta = {
  title: 'Modals/MainModal',
  component: MainModal,
  tags: ['autodocs'],
  args: {
    trigger: <button type="button">Open Modal</button>,
    header: 'Modal Header',
    children: 'This is the modal body content.',
    footer: (onClose: () => void) => (
      <button type="button" onClick={onClose}>
        Close
      </button>
    ),
    onOpen: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof MainModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open Modal' }));
    await expect(canvas.getByRole('dialog', { name: 'Modal Header' })).toBeVisible();
    await expect(args.onOpen).toHaveBeenCalledOnce();

    await userEvent.click(canvas.getByRole('button', { name: 'Close' }));
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument();
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
};

export const Open: Story = {
  args: { defaultOpen: true },
  parameters: {
    // Keeps the open dialog from covering the docs page.
    docs: { story: { inline: false, height: '400px' } },
  },
};
