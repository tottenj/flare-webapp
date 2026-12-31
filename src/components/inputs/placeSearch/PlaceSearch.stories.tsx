import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, screen } from 'storybook/test';
import PlaceSearch from './PlaceSearch';

// Typing in the search box calls Google Places, so no story types in it.
const meta = {
  title: 'Inputs/Place Search',
  component: PlaceSearch,
  args: {
    label: 'Location',
    required: true,
    onChange: fn(),
    onClear: fn(),
  },
} satisfies Meta<typeof PlaceSearch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLocation: Story = {
  args: {
    value: {
      placeId: 'place_123',
      address: 'Toronto, ON',
      lat: 43.6535,
      lng: -79.3839,
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Toronto, ON/ })).toBeVisible();
  },
};

export const Primary: Story = {
  args: { ...WithLocation.args, variant: 'primary' },
};

export const ReopenedKeepsLocation: Story = {
  args: WithLocation.args,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Toronto, ON/ }));
    // The list renders outside the story's canvas.
    await expect(await screen.findByRole('option', { name: 'Toronto, ON' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    await expect(args.onClear).not.toHaveBeenCalled();
  },
};

export const Invalid: Story = {
  args: { errorMessage: 'Pick a location' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Pick a location')).toBeVisible();
  },
};
