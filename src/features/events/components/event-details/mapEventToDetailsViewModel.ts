import type { EventDetailsDto } from '@/features/events/schemas/eventDetailsDtoSchema';
import type { EventViewer } from '@/lib/types/EventViewer';
import formatAgeRange from '@/lib/utils/ui/formatAgeRange/formatAgeRange';
import formatEventCategory from '../../utils/formatEventCategory';
import { formatEventSchedule } from '../../utils/formatEventSchedule';
import formatEventPrice from '@/lib/utils/ui/formatEventPrice/formatEventPrice';

export type EventDetailsViewModel = ReturnType<typeof mapEventToDetailsViewModel>;
export type EventLocationModel = {
  address: string;
  directionsUrl: string;
};

export function mapEventToDetailsViewModel(
  event: Omit<EventDetailsDto, 'status' | 'imagePath'>,
  imageUrl: string | null,
  viewer?: EventViewer,
  organizerImageUrl: string | null = null
) {
  const { address, placeId } = event.location;
  return {
    id: event.id,
    title: event.title,
    description: event.description,
    tags: event.tags.map((tag) => tag.label),
    imageUrl,
    price: getPrice(event.pricing),
    ticketLink: event.ticketLink,
    // Signed-out visitors can press Save too: it sends them to sign in.
    canSave: !viewer?.orgIds.includes(event.organization.id),
    isSaved: event.viewer?.isSaved ?? false,
    categoryLabel: formatEventCategory(event.category),
    ageLabel: formatAgeRange(event.ageRestriction),
    organizer: {
      name: event.organization.name,
      description: event.organization.description,
      imageUrl: organizerImageUrl,
      website: getWebLink(event.organization.website),
    },
    schedule: formatEventSchedule(event.startsAt, event.endsAt, event.timezone),
    location: address ? { address, directionsUrl: getDirectionsUrl(address, placeId) } : null,
  };
}

export function getPrice({ type, minCents, maxCents, currency }: EventDetailsDto['pricing']) {
  const amount = formatEventPrice({
    priceType: type,
    minPrice: minCents,
    maxPrice: maxCents,
    currency,
    isCompact: true,
  });
  // Labels such as "Free" have no number, so they need no currency.
  return { amount, currency: /\d/.test(amount) ? currency : null };
}

// Organizations type this in, and sign-up accepts any kind of URL, so only link to web pages.
function getWebLink(url: string | null) {
  return url && /^https?:\/\//i.test(url) ? url : null;
}

export function getDirectionsUrl(address: string, placeId: string | null) {
  const params = new URLSearchParams({ api: '1', destination: address });
  if (placeId) params.set('destination_place_id', placeId);
  return `https://www.google.com/maps/dir/?${params}`;
}
