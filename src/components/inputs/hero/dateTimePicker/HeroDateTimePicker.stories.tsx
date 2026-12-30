import { parseZonedDateTime } from '@internationalized/date';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { expect, fn, screen, waitFor, within } from 'storybook/test';
import HeroDateTimePicker, { type HeroDateTimePickerProps } from './HeroDateTimePicker';

// Holds the value, the way a form does in the app.
function HeroDateTimePickerStory({ value: initial, onChange, ...props }: HeroDateTimePickerProps) {
  const [value, setValue] = useState(initial);

  return (
    <HeroDateTimePicker
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

const meta = {
  component: HeroDateTimePickerStory,
  args: {
    label: 'Starts',
    placeholderValue: parseZonedDateTime('2026-11-14T19:00[America/Toronto]'),
    onChange: fn(),
    onBlur: fn(),
  },
} satisfies Meta<typeof HeroDateTimePickerStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Typed: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('spinbutton', { name: /month/ }));
    await userEvent.keyboard('11142026900PM');
    await expect(args.onChange).toHaveBeenLastCalledWith(
      '2026-11-14T21:00:00-05:00[America/Toronto]'
    );
  },
};

export const PickedFromCalendar: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Starts/ }));
    // The calendar renders outside the story's canvas.
    const popup = within(await screen.findByRole('dialog'));
    await expect(args.onBlur).not.toHaveBeenCalled();
    await userEvent.click(popup.getByRole('button', { name: /November 20,/ }));
    await expect(args.onChange).toHaveBeenLastCalledWith(
      '2026-11-20T19:00:00-05:00[America/Toronto]'
    );

    // The page is hidden from screen readers until the calendar has closed.
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole('spinbutton', { name: /hour/ }));
    await userEvent.keyboard('8');
    await expect(args.onChange).toHaveBeenLastCalledWith(
      '2026-11-20T20:00:00-05:00[America/Toronto]'
    );
  },
};

export const Clearable: Story = {
  args: {
    label: 'Ends (optional)',
    value: '2026-11-14T21:00:00-05:00[America/Toronto]',
    clearLabel: 'Remove end',
  },
};

export const Cleared: Story = {
  args: Clearable.args,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove end' }));
    await expect(args.onChange).toHaveBeenLastCalledWith(null);
    const month = canvas.getByRole('spinbutton', { name: /month/ });
    await expect(month).toHaveTextContent('mm');
    await expect(month).toHaveFocus();
    await expect(canvas.queryByRole('button', { name: 'Remove end' })).not.toBeInTheDocument();
  },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: 'Start date and time is required' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Start date and time is required')).toBeVisible();
  },
};
