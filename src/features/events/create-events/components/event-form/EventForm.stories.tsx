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
import EventForm from './EventForm';

// Holds the form values, the way NewEvent does in the app.
function EventFormStory({ values }: { values: Partial<EventFormInput> }) {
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
      category: 'NIGHTLIFE',
      ageRestriction: 'AGE_19_PLUS',
      priceType: 'PWYC',
      ticketLink: 'https://example.com/tickets',
      tags: ['dance', 'drag', 'live dj'],
      location: {
        placeId: 'place_123',
        address: '519 Church St, Toronto, ON',
        lat: 43.6664,
        lng: -79.3809,
      },
      startDateTime: '2026-11-14T21:00:00-05:00[America/Toronto]',
      endDateTime: '2026-11-15T02:00:00-05:00[America/Toronto]',
    },
  },
};

export const InvalidTicketLink: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Ticket link (optional)');
    await userEvent.type(input, 'example.com');
    await userEvent.tab();
    const error = 'Enter a full link, starting with https://';
    await expect(await canvas.findByText(error)).toBeVisible();

    await userEvent.clear(input);
    await waitFor(() => expect(canvas.queryByText(error)).not.toBeInTheDocument());
  },
};

export const MissingValues: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByLabelText('Event name'));
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(await canvas.findByText('Event name is required')).toBeVisible();
    await expect(await canvas.findByText('Description is required')).toBeVisible();
    await expect(await canvas.findByText('Category is required')).toBeVisible();
    await expect(await canvas.findByText('Age restriction is required')).toBeVisible();
    await expect(await canvas.findByText('Price type is required')).toBeVisible();

    await userEvent.click(canvas.getAllByRole('spinbutton', { name: /month/ })[0]);
    await userEvent.click(canvas.getByLabelText('Event name'));
    await expect(await canvas.findByText('Start date and time is required')).toBeVisible();

    await userEvent.type(canvas.getByLabelText('Event name'), 'Queer Dance Party');
    await expect(canvas.queryByText('Event name is required')).not.toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: /Category/ }));
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: 'Nightlife' }));
    await waitFor(() => expect(canvas.queryByText('Category is required')).not.toBeInTheDocument());
  },
};
