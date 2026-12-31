import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import HeroNumberField, { type HeroNumberFieldProps } from './HeroNumberField';

// Holds the value, the way a form does in the app.
function HeroNumberFieldStory({ value: initialValue, onChange, ...props }: HeroNumberFieldProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <HeroNumberField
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
  component: HeroNumberFieldStory,
  args: { label: 'Capacity', onChange: fn() },
} satisfies Meta<typeof HeroNumberFieldStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Typed: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText('Capacity');
    await userEvent.click(input);
    await userEvent.keyboard('1500');
    await userEvent.tab();
    await expect(args.onChange).toHaveBeenLastCalledWith(1500);
    await expect(input).toHaveValue('1,500');
  },
};

export const Cleared: Story = {
  args: { value: 20 },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText('Capacity');
    await userEvent.clear(input);
    await userEvent.tab();
    await expect(args.onChange).toHaveBeenLastCalledWith(undefined);
    await expect(input).toHaveValue('');
  },
};

export const WithDescription: Story = {
  args: { value: 150, description: 'How many people the venue holds.' },
};

export const Disabled: Story = {
  args: { value: 150, isDisabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Capacity')).toBeDisabled();
  },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: 'Enter a number' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Enter a number')).toBeVisible();
  },
};
