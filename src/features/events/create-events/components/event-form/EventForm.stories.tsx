import { zodResolver } from '@hookform/resolvers/zod';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormProvider, useForm } from 'react-hook-form';
import { expect } from 'storybook/test';
import {
  emptyEventForm,
  eventFormSchema,
  type EventFormInput,
  type EventFormValues,
} from '../../schemas/eventFormSchema';
import EventForm from './EventForm';

// Holds the form values, the way NewEvent does in the app.
function EventFormStory({ values }: { values: EventFormInput }) {
  const methods = useForm<EventFormInput, unknown, EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: values,
    mode: 'onTouched',
  });

  return (
    <FormProvider {...methods}>
      <EventForm />
    </FormProvider>
  );
}

const meta = {
  component: EventFormStory,
  args: { values: emptyEventForm },
} satisfies Meta<typeof EventFormStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const FilledIn: Story = {
  args: {
    values: {
      eventName: 'Queer Dance Party',
      eventDescription: 'A night for dancing, start to finish.',
    },
  },
};

export const MissingValues: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByLabelText('Event name'));
    await userEvent.tab();
    await userEvent.tab();
    await expect(await canvas.findByText('Event name is required')).toBeVisible();
    await expect(await canvas.findByText('Description is required')).toBeVisible();

    await userEvent.type(canvas.getByLabelText('Event name'), 'Queer Dance Party');
    await expect(canvas.queryByText('Event name is required')).not.toBeInTheDocument();
  },
};
