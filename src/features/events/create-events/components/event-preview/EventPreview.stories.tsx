import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormProvider, useForm } from 'react-hook-form';
import { emptyEventForm, type EventFormInput } from '../../schemas/eventFormSchema';
import EventPreview from './EventPreview';

// Holds the form values the preview reads.
function EventPreviewStory({ values }: { values: Partial<EventFormInput> }) {
  const methods = useForm<EventFormInput>({ defaultValues: values });

  return (
    <FormProvider {...methods}>
      <EventPreview organizerName="Together Toronto" />
    </FormProvider>
  );
}

const meta = {
  component: EventPreviewStory,
  args: { values: emptyEventForm },
} satisfies Meta<typeof EventPreviewStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NothingFilledIn: Story = {};

export const FilledIn: Story = {
  args: {
    values: {
      category: 'NIGHTLIFE',
      ageRestriction: 'AGE_19_PLUS',
      eventName: 'Queer Dance Party',
      eventDescription:
        'A night for dancing, start to finish.\n\nCome solo or bring your people. We open with house and disco at nine.',
    },
  },
};
