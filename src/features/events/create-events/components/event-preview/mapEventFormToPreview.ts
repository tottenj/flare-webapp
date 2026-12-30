import type { EventDetailsViewModel } from '@/features/events/components/event-details/mapEventToDetailsViewModel';
import type { EventFormInput } from '../../schemas/eventFormSchema';
import formatEventCategory from '@/features/events/utils/formatEventCategory';
import {
  formatEventSchedule,
  type EventSchedule,
} from '@/features/events/utils/formatEventSchedule';
import { parseZonedToUTC } from '@/lib/utils/dateTime/dateTimeHelpers';
import formatAgeRange from '@/lib/utils/ui/formatAgeRange/formatAgeRange';

/**
 * Turns unfinished form values into what EventDetails shows. Anything not filled in yet gets a
 * label that says so, never a made-up detail.
 */
export function mapEventFormToPreview(
  {
    eventName,
    eventDescription,
    category,
    ageRestriction,
    startDateTime,
    endDateTime,
  }: Partial<EventFormInput>,
  organizerName: string
): EventDetailsViewModel {
  return {
    id: 'preview',
    title: eventName?.trim() || 'Your event name',
    description: eventDescription?.trim() || 'Your description will appear here.',
    organizer: { name: organizerName, description: '', imageUrl: null, website: null },
    canSave: false,
    isSaved: false,
    // TODO: read these from the form as each section is added.
    categoryLabel: category ? formatEventCategory(category) : 'Category',
    ageLabel: ageRestriction ? formatAgeRange(ageRestriction) : 'Ages',
    schedule: getSchedule(startDateTime, endDateTime),
    location: null,
    tags: [],
    imageUrl: null,
    price: { amount: 'Price not set', currency: null },
    ticketLink: null,
  };
}

function getSchedule(
  startDateTime: EventFormInput['startDateTime'] | null | undefined,
  endDateTime: EventFormInput['endDateTime']
): EventSchedule {
  if (!startDateTime) {
    return {
      monthLabel: 'Date',
      dayLabel: '–',
      dateLabel: 'Date not set',
      timeLabel: 'Time not set',
    };
  }

  const start = parseZonedToUTC(startDateTime);
  const end = endDateTime ? parseZonedToUTC(endDateTime) : null;
  return formatEventSchedule(
    start.utcDate.toISOString(),
    end?.utcDate.toISOString() ?? null,
    start.timeZone
  );
}
