import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { type ComponentProps, useState } from 'react';
import { expect, fn, screen } from 'storybook/test';
import TagSelect from './TagSelect';

// Holds the tags, the way a form does in the app.
function TagSelectStory({
  values: initialValues,
  onChange,
  ...props
}: ComponentProps<typeof TagSelect>) {
  const [values, setValues] = useState(initialValues);

  return (
    <TagSelect
      {...props}
      values={values}
      onChange={(next) => {
        setValues(next);
        onChange(next);
      }}
    />
  );
}

const meta = {
  component: TagSelectStory,
  args: { values: [], onChange: fn() },
} satisfies Meta<typeof TagSelectStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Searched: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Tags' }));
    await userEvent.keyboard('dra');
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: 'drag' }));
    await expect(args.onChange).toHaveBeenLastCalledWith(['drag']);
  },
};

export const NothingFound: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Tags' }));
    await userEvent.keyboard('zzz');
    await expect(await screen.findByText('No tags found')).toBeInTheDocument();
  },
};

export const NewTag: Story = {
  args: { allowsCustomValue: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Tags' }));
    // Saved in lowercase with single spaces, so it shows that way at once.
    await userEvent.keyboard('Leather  Night{Enter}');
    await expect(args.onChange).toHaveBeenLastCalledWith(['leather night']);
  },
};

export const Full: Story = {
  args: {
    values: ['dance', 'drag', 'live dj', 'karaoke', 'sober'],
    maxValues: 5,
    allowsCustomValue: true,
    description: 'Up to 5 tags.',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByPlaceholderText('5 of 5 tags added')).toHaveAttribute('readonly');
  },
};
