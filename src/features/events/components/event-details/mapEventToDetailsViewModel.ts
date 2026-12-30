import type { EventDto } from '@/lib/schemas/event/eventDtoSchema';
import { EVENT_CATEGORY_META } from '@/lib/types/EventCategory';
import formatAgeRange from '@/lib/utils/ui/formatAgeRange/formatAgeRange';
import { formatEventSchedule } from '../../utils/formatEventSchedule';

export type EventDetailsViewModel = ReturnType<typeof mapEventToDetailsViewModel>;
export type EventLocationModel = {
  address: string;
  directionsUrl: string;
} 

export function mapEventToDetailsViewModel(
  event: Omit<EventDto, 'id' | 'status' | 'imagePath'>,
  imageUrl: string | null
) {
  const { address, placeId } = event.location;
  return {
    title: event.title,
    imageUrl,
    categoryLabel: EVENT_CATEGORY_META[event.category].label,
    ageLabel: formatAgeRange(event.ageRestriction),
    organizerName: event.organization.name,
    schedule: formatEventSchedule(event.startsAt, event.endsAt, event.timezone),
    location: address ? { address, directionsUrl: getDirectionsUrl(address, placeId) } : null,
  };
}

function getDirectionsUrl(address: string, placeId: string | null) {
  const params = new URLSearchParams({ api: '1', destination: address });
  if (placeId) params.set('destination_place_id', placeId);
  return `https://www.google.com/maps/dir/?${params}`;
}
