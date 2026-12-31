import { zodResolver } from '@hookform/resolvers/zod';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormProvider, useForm } from 'react-hook-form';
import { expect, screen, waitFor } from 'storybook/test';
import {
  emptyEventForm,
  eventFormSchema,
  type EventFormInput,
  type EventFormValues,
} from '../../schemas/eventFormSchema';
import EventPriceFields from './EventPriceFields';

// Holds the form values, the way NewEvent does in the app.
function EventPriceFieldsStory({ values }: { values: Partial<EventFormInput> }) {
  const methods = useForm<EventFormInput, unknown, EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: values,
    mode: 'onTouched',
  });

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-5">
        <EventPriceFields />
      </div>
    </FormProvider>
  );
}

const meta = {
  component: EventPriceFieldsStory,
  args: { values: emptyEventForm },
} satisfies Meta<typeof EventPriceFieldsStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NothingChosen: Story = {};

export const Free: Story = {
  args: { values: { priceType: 'FREE' } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
  },
};

export const Fixed: Story = {
  args: { values: { priceType: 'FIXED', minPrice: 25 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Price (CAD)')).toHaveValue('$25.00');
    await expect(canvas.queryByLabelText('Maximum (CAD)')).not.toBeInTheDocument();
  },
};

export const Range: Story = {
  args: { values: { priceType: 'RANGE', minPrice: 20, maxPrice: 35 } },
};

export const MissingPrice: Story = {
  args: { values: { priceType: 'FIXED' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByLabelText('Price (CAD)'));
    await userEvent.tab();
    await expect(await canvas.findByText('Enter a price')).toBeVisible();

    // Another price type starts without the old error.
    await userEvent.click(canvas.getByRole('button', { name: /Price type/ }));
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: 'Range' }));
    await expect(await canvas.findByLabelText('Minimum (CAD)')).toBeVisible();
    await waitFor(() => expect(canvas.queryByText('Enter a price')).not.toBeInTheDocument());
  },
};

export const MaximumBelowMinimum: Story = {
  args: { values: { priceType: 'RANGE', minPrice: 20 } },
  play: async ({ canvas, userEvent }) => {
    const error = 'The maximum must be more than the minimum';
    await userEvent.click(canvas.getByLabelText('Maximum (CAD)'));
    await userEvent.keyboard('10');
    await userEvent.tab();
    await expect(await canvas.findByText(error)).toBeVisible();

    const minimum = canvas.getByLabelText('Minimum (CAD)');
    await userEvent.clear(minimum);
    await userEvent.type(minimum, '5');
    await userEvent.tab();
    await waitFor(() => expect(canvas.queryByText(error)).not.toBeInTheDocument());
  },
};
