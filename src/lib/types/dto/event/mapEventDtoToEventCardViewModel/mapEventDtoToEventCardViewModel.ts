'use server';
import type { EventCardViewModel } from '@/lib/types/dto/event/mapEventDtoToEventCardViewModel/EventCardViewModel';
import type { EventDto } from '@/features/events/schemas/eventDtoSchema';
import ImageService from '@/lib/services/imageService/ImageService';
import type { EventViewer } from '@/lib/types/EventViewer';
import formatAgeRange from '@/lib/utils/ui/formatAgeRange/formatAgeRange';
import { EventDateTimeLabels, formatDateTime } from '@/lib/utils/ui/formatDateTime/formatDateTime';
import formatEventPrice from '@/lib/utils/ui/formatEventPrice/formatEventPrice';

export default async function mapEventDtoToEventCardViewModel(
  event: EventDto,
  viewer?: EventViewer
): Promise<EventCardViewModel> {
  let imgUrl: string | null = null;
  if (event.imagePath) {
    try {
      imgUrl = await ImageService.getDownloadUrl(event.imagePath);
    } catch (error) {
      imgUrl = null;
    }
  }
  const startDateTimeLabels = formatDateTime(event.startsAt, event.timezone);
  let endDateTimeLabels: EventDateTimeLabels | null | undefined = null;
  if (event.endsAt) {
    endDateTimeLabels = formatDateTime(event.endsAt, event.timezone);
  }

  let tags: string[] = [];
  if (event.tags.length > 0) {
    tags = event.tags.map((tag) => {
      return tag.label;
    });
  }

  return {
    id: event.id,
    title: event.title,
    organizerName: event.organization.name,
    imageUrl: imgUrl,
    tags: tags,
    startDateLabel: startDateTimeLabels.dateLabel,
    startTimeLabel: startDateTimeLabels.timeLabel,
    endDateLabel: endDateTimeLabels?.dateLabel,
    endTimeLabel: endDateTimeLabels?.timeLabel,
    timezoneLabel: startDateTimeLabels.timezoneLabel,
    locationLabel: event.location.address,
    priceLabel: formatEventPrice({
      priceType: event.pricing.type,
      minPrice: event.pricing.minCents,
      maxPrice: event.pricing.maxCents,
      currency: event.pricing.currency,
    }),
    ageRestrictionLabel: formatAgeRange(event.ageRestriction),
    description: event.description,
    canSave: viewer !== undefined && !viewer.orgIds.includes(event.organization.id),
    isSaved: event.viewer?.isSaved ?? false,
    ticketLink: event.ticketLink ?? undefined,
  };
}
