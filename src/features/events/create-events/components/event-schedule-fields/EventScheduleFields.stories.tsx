import { zodResolver } from '@hookform/resolvers/zod';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormProvider, useForm } from 'react-hook-form';
import { expect, screen, waitFor, within } from 'storybook/test';
import {
  emptyEventForm,
  eventFormSchema,
  type EventFormInput,
  type EventFormValues,
} from '../../schemas/eventFormSchema';
import EventScheduleFields from './EventScheduleFields';

// Holds the form values, the way NewEvent does in the app.
function EventScheduleFieldsStory({ values }: { values: Partial<EventFormInput> }) {
  const methods = useForm<EventFormInput, unknown, EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: values,
    mode: 'onTouched',
  });

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-5">
        <EventScheduleFields />
      </div>
    </FormProvider>
  );
}

const meta = {
  component: EventScheduleFieldsStory,
  args: { values: emptyEventForm },
} satisfies Meta<typeof EventScheduleFieldsStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Overnight: Story = {
  args: {
    values: {
      startDateTime: '2026-11-14T21:00:00-05:00[America/Toronto]',
      endDateTime: '2026-11-15T02:00:00-05:00[America/Toronto]',
    },
  },
};

export const TimeZoneChanged: Story = {
  args: Overnight.args,
  play: async ({ canvas, userEvent }) => {
    const timeZone = canvas.getByRole('combobox', { name: 'Time zone' });
    await expect(timeZone).toHaveValue('Toronto (Eastern Time)');
    // Clicking selects the text, so typing replaces it.
    await userEvent.click(timeZone);
    await userEvent.keyboard('los angeles');
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: /Los Angeles/ }));

    // The page is hidden from screen readers until the list has closed.
    const start = await canvas.findByRole('group', { name: 'Starts' });
    const end = canvas.getByRole('group', { name: 'Ends (optional)' });
    await expect(timeZone).toHaveValue('Los Angeles (Pacific Time)');
    // The times stay as typed.
    await expect(within(start).getByRole('spinbutton', { name: /hour/ })).toHaveTextContent('9');
    await expect(within(end).getByRole('spinbutton', { name: /hour/ })).toHaveTextContent('2');
  },
};

// The rest of the form is still empty here, so the error doesn't wait for the other fields.
export const EndBeforeStart: Story = {
  args: {
    values: {
      startDateTime: '2026-11-14T21:00:00-05:00[America/Toronto]',
      endDateTime: '2026-11-14T22:00:00-05:00[America/Toronto]',
    },
  },
  play: async ({ canvas, userEvent }) => {
    const start = within(canvas.getByRole('group', { name: 'Starts' }));
    await userEvent.click(start.getByRole('spinbutton', { name: /hour/ }));
    await userEvent.keyboard('11');
    await expect(await canvas.findByText('The end must be after the start')).toBeVisible();

    await userEvent.click(start.getByRole('spinbutton', { name: /hour/ }));
    await userEvent.keyboard('8');
    await waitFor(() =>
      expect(canvas.queryByText('The end must be after the start')).not.toBeInTheDocument()
    );
  },
};
