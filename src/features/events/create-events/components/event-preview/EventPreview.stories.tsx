import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormProvider, useForm } from 'react-hook-form';
import { expect } from 'storybook/test';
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

export const WithPoster: Story = {
  args: { values: { ...emptyEventForm, eventName: 'Queer Dance Party' } },
  loaders: [
    async () => {
      const canvas = new OffscreenCanvas(600, 900);
      const context = canvas.getContext('2d')!;
      context.fillStyle = '#7c3aed';
      context.fillRect(0, 0, 600, 900);
      const image = new File([await canvas.convertToBlob()], 'poster.png', { type: 'image/png' });
      return { image };
    },
  ],
  render: ({ values }, { loaded }) => (
    <EventPreviewStory values={{ ...values, image: loaded.image as File }} />
  ),
  play: async ({ canvas }) => {
    const images = await canvas.findAllByRole('img');
    await expect(images.some((image) => image.getAttribute('src')?.startsWith('blob:'))).toBe(true);
  },
};

export const FilledIn: Story = {
  args: {
    values: {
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
      eventName: 'Queer Dance Party',
      eventDescription:
        'A night for dancing, start to finish.\n\nCome solo or bring your people. We open with house and disco at nine.',
    },
  },
};
