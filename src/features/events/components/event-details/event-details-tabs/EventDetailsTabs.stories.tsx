import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import EventDetailsTabs from './EventDetailsTabs';

const meta = {
  component: EventDetailsTabs,
  args: {
    description: 'A night of dancing with local DJs.\n\nAll are welcome.',
    organizer: {
      name: 'Together Toronto',
      description: 'We host community nights across the city.',
      // A path would make the avatar request the picture from storage.
      imagePath: null,
      website: 'https://together.example.com',
    },
  },
} satisfies Meta<typeof EventDetailsTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const About: Story = {
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('tabpanel')).toHaveTextContent('A night of dancing');
  },
};

export const Organizer: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('tab', { name: 'Organizer' }));
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Together Toronto');
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('We host community nights');
  },
};
