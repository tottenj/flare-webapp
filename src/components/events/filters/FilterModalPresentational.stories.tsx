import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import FilterModalPresentational from './FilterModalPresentational';

const meta = {
  title: 'Events/Filters/FilterModalPresentational',
  component: FilterModalPresentational,
  args: {
    onCategoryChange: fn(),
    onLocationChange: fn(),
    onDistanceChange: fn(),
    onClear: fn(),
  },
} satisfies Meta<typeof FilterModalPresentational>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('slider')).toBeDisabled();
    await expect(canvas.getByText('Pick a location to enable distance.')).toBeVisible();

    await userEvent.selectOptions(canvas.getByLabelText('Event Category'), 'SOCIAL');
    await expect(args.onCategoryChange).toHaveBeenCalledWith('SOCIAL');
  },
};

export const WithFilters: Story = {
  args: {
    category: 'SOCIAL',
    location: {
      placeId: 'place_123',
      address: 'Toronto, ON',
      lat: 43.6535,
      lng: -79.3839,
    },
    distance: 25,
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('slider')).toBeEnabled();
    await expect(canvas.getByText('25 km')).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Clear Filters' }));
    await expect(args.onClear).toHaveBeenCalledOnce();
  },
};
