import type { EventDetailsViewModel } from '@/features/events/components/event-details/mapEventToDetailsViewModel';
import type { EventFormInput } from '../../schemas/eventFormSchema';

/**
 * Turns unfinished form values into what EventDetails shows. Anything not filled in yet gets a
 * label that says so, never a made-up detail.
 */
export function mapEventFormToPreview(
  { eventName, eventDescription }: Partial<EventFormInput>,
  organizerName: string
): EventDetailsViewModel {
  return {
    id: 'preview',
    title: eventName?.trim() || 'Your event name',
    description: eventDescription?.trim() || 'Your description will appear here.',
    organizer: { name: organizerName, description: '', imageUrl: null, website: null },
    // The preview isn't a real event, so it can't be saved.
    canSave: false,
    isSaved: false,
    // TODO: read these from the form as each section is added.
    categoryLabel: 'Category',
    ageLabel: 'Ages',
    schedule: {
      monthLabel: 'Date',
      dayLabel: '–',
      dateLabel: 'Date not set',
      timeLabel: 'Time not set',
    },
    location: null,
    tags: [],
    imageUrl: null,
    price: { amount: 'Price not set', currency: null },
    ticketLink: null,
  };
}
