import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen, waitFor } from 'storybook/test';
import FullPosterButton from './FullPosterButton';

const meta = {
  component: FullPosterButton,
  args: { title: 'Queer Dance Party', imageUrl: '/stockEvent.jpg' },
} satisfies Meta<typeof FullPosterButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'View full poster' }));
    // The dialog renders outside the story's canvas.
    await waitFor(() =>
      expect(screen.getByRole('dialog', { name: 'Queer Dance Party poster' })).toBeVisible()
    );
  },
};
