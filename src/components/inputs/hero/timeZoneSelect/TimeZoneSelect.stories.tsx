import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { expect, fn, screen, waitFor } from 'storybook/test';
import TimeZoneSelect from './TimeZoneSelect';

type StoryProps = { value: string; onChange: (timeZone: string) => void; description?: string };

// Holds the value, the way a form does in the app.
function TimeZoneSelectStory({ value: initial, onChange, description }: StoryProps) {
  const [value, setValue] = useState(initial);

  return (
    <TimeZoneSelect
      value={value}
      description={description}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

const meta = {
  component: TimeZoneSelectStory,
  args: { value: 'America/Toronto', onChange: fn() },
} satisfies Meta<typeof TimeZoneSelectStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithDescription: Story = {
  args: { description: 'Used for both the start and the end.' },
};

export const SearchedByCity: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Time zone' });
    // Clicking selects the text, so typing replaces it.
    await userEvent.click(input);
    await userEvent.keyboard('los angeles');
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: /Los Angeles/ }));
    await expect(args.onChange).toHaveBeenLastCalledWith('America/Los_Angeles');
    await waitFor(() => expect(input).toHaveValue('Los Angeles (Pacific Time)'));
  },
};

export const ClearedKeepsChoice: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Time zone' });
    await userEvent.clear(input);
    await userEvent.tab();
    await waitFor(() => expect(input).toHaveValue('Toronto (Eastern Time)'));
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};

export const NothingFound: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Time zone' });
    await userEvent.click(input);
    await userEvent.keyboard('zzz');
    // The list fades in.
    const message = await screen.findByText('No time zones found');
    await waitFor(() => expect(message).toBeVisible());
  },
};
