import {
  getDirectionsUrl,
  getPrice,
  type EventDetailsViewModel,
} from '@/features/events/components/event-details/mapEventToDetailsViewModel';
import { eventBaseSchema } from '@/features/events/schemas/eventBaseSchema';
import { EVENT_CURRENCY, type EventFormInput } from '../../schemas/eventFormSchema';
import formatEventCategory from '@/features/events/utils/formatEventCategory';
import {
  formatEventSchedule,
  type EventSchedule,
} from '@/features/events/utils/formatEventSchedule';
import { parseZonedToUTC } from '@/lib/utils/dateTime/dateTimeHelpers';
import formatAgeRange from '@/lib/utils/ui/formatAgeRange/formatAgeRange';
import Money from '@/lib/domain/money/Money';
import type { DeepPartial } from 'react-hook-form';

// What useWatch returns: any field, or part of the location, may be missing.
type UnfinishedEvent = DeepPartial<EventFormInput>;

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
    priceType,
    minPrice,
    maxPrice,
    ticketLink,
    location,
    tags,
  }: UnfinishedEvent,
  organizerName: string,
  imageUrl: string | null = null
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
    location: getLocation(location),
    tags: tags?.filter((tag) => tag !== undefined) ?? [],
    imageUrl,
    price: getPreviewPrice({ priceType, minPrice, maxPrice }),
    // A half-typed link shows no ticket button.
    ticketLink: eventBaseSchema.shape.ticketLink.safeParse(ticketLink).data ?? null,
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

function getLocation(location: UnfinishedEvent['location']) {
  if (!location?.address) return null;

  const { address, placeId } = location;
  return { address, directionsUrl: getDirectionsUrl(address, placeId ?? null) };
}

function getPreviewPrice({ priceType, minPrice, maxPrice }: UnfinishedEvent) {
  const isMissingAmount =
    ((priceType === 'FIXED' || priceType === 'RANGE') && minPrice === undefined) ||
    (priceType === 'RANGE' && maxPrice === undefined);
  if (!priceType || isMissingAmount) return { amount: 'Price not set', currency: null };

  return getPrice({
    type: priceType,
    minCents: toCents(minPrice),
    maxCents: toCents(maxPrice),
    currency: EVENT_CURRENCY,
  });
}

function toCents(dollars: number | undefined) {
  return dollars === undefined ? null : Money.fromDollars(dollars).cents;
}
