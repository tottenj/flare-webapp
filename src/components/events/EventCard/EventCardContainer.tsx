import EventCardPresentational, {
  EventCardViewModel,
} from '@/components/events/EventCard/presentational/EventCardPresentational';
import { logger } from '@/lib/logger';
import { EventService } from '@/lib/services/eventService/eventService';
import { EventViewer } from '@/lib/types/EventViewer';
import mapEventDtoToEventCardViewModel from '@/lib/types/dto/event/mapEventDtoToEventCardViewModel/mapEventDtoToEventCardViewModel';

export default async function EventCardContainer({
  eventId,
  viewer,
}: {
  eventId: string;
  viewer?: EventViewer;
}) {
  let event: EventCardViewModel | null;
  let eventDto;
  try {
    eventDto = await EventService.getEventById(eventId, viewer);
  } catch (error) {
    logger.error('Error fetching event by ID', { eventId, error });
    return null;
  }
  if (!eventDto) return null;
  try {
    event = await mapEventDtoToEventCardViewModel(eventDto, viewer);
  } catch (error) {
    logger.error('Error mapping EventDto to EventCardViewModel', { eventId, error });
    return null;
  }
  if (!event) return null;

  return <EventCardPresentational event={event} />;
}
