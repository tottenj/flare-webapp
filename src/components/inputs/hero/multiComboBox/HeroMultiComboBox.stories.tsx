import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { expect, fn, screen, waitFor } from 'storybook/test';
import HeroMultiComboBox, { type HeroMultiComboBoxProps } from './HeroMultiComboBox';

// Holds the values and the typed text, the way a form does in the app.
function HeroMultiComboBoxStory({
  values: initialValues,
  onChange,
  ...props
}: Omit<HeroMultiComboBoxProps, 'inputValue' | 'onInputChange'>) {
  const [values, setValues] = useState(initialValues);
  const [inputValue, setInputValue] = useState('');

  return (
    <HeroMultiComboBox
      {...props}
      values={values}
      onChange={(next) => {
        setValues(next);
        onChange(next);
      }}
      inputValue={inputValue}
      onInputChange={setInputValue}
    />
  );
}

const meta = {
  component: HeroMultiComboBoxStory,
  args: {
    label: 'Neighbourhoods',
    placeholder: 'Search neighbourhoods',
    options: ['Church-Wellesley', 'Kensington Market', 'Leslieville', 'Parkdale'],
    values: [],
    onChange: fn(),
  },
} satisfies Meta<typeof HeroMultiComboBoxStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Picked: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Neighbourhoods' });
    await userEvent.click(input);
    await userEvent.keyboard('park');
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: 'Parkdale' }));
    await expect(args.onChange).toHaveBeenLastCalledWith(['Parkdale']);
    await expect(input).toHaveValue('');

    // The list stays open for choosing more, and hides the page from screen readers until it closes.
    await userEvent.tab();
    await expect(await canvas.findByRole('row', { name: 'Parkdale' })).toBeVisible();
  },
};

export const OnlySuggestions: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Neighbourhoods' }));
    await userEvent.keyboard('somewhere else{Enter}');
    await userEvent.tab();
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};

export const CustomValues: Story = {
  args: { allowsCustomValue: true },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Neighbourhoods' });
    await userEvent.click(input);
    await userEvent.keyboard('Junction{Enter}');
    await expect(args.onChange).toHaveBeenLastCalledWith(['Junction']);
    await userEvent.keyboard('Annex,');
    await expect(args.onChange).toHaveBeenLastCalledWith(['Junction', 'Annex']);

    await userEvent.keyboard('Riverdale');
    await userEvent.click(await screen.findByRole('option', { name: 'Add “Riverdale”' }));
    await expect(args.onChange).toHaveBeenLastCalledWith(['Junction', 'Annex', 'Riverdale']);

    // Leaving the field keeps what was typed.
    await userEvent.keyboard('Danforth');
    await userEvent.tab();
    await expect(args.onChange).toHaveBeenLastCalledWith([
      'Junction',
      'Annex',
      'Riverdale',
      'Danforth',
    ]);
  },
};

export const Removed: Story = {
  args: { values: ['Leslieville', 'Parkdale'] },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole('button', { name: /Remove/ })[0]);
    await expect(args.onChange).toHaveBeenLastCalledWith(['Parkdale']);
    await waitFor(() =>
      expect(canvas.queryByRole('row', { name: 'Leslieville' })).not.toBeInTheDocument()
    );
  },
};

export const Full: Story = {
  args: { values: ['Leslieville'], maxValues: 2, description: 'Up to 2.' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Neighbourhoods' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Parkdale' }));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await expect(canvas.getByRole('combobox', { name: 'Neighbourhoods' })).toHaveAttribute(
      'readonly'
    );
  },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: 'Choose a neighbourhood' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Choose a neighbourhood')).toBeVisible();
  },
};
