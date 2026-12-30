import EventDetailsTabs from './event-details-tabs/EventDetailsTabs';
import type { EventDetailsViewModel } from './mapEventToDetailsViewModel';
import HeroCard from '@/components/ui/HeroCard/HeroCard';
import EventActions from '../event-actions/EventActions';
import EventDateLocation from '../event-date-location/EventDateLocation';
import EventHeading from '../event-heading/EventHeading';
import EventPoster from '../event-poster/EventPoster';
import EventTags from '../event-tags/EventTags';

export default function EventDetails({ event }: { event: EventDetailsViewModel }) {
  return (
    <HeroCard className="gap-0 overflow-clip p-0">
      <HeroCard.Content className="grid grid-cols-1 gap-0 px-4 pb-6 md:grid-cols-[280px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-10 md:px-9 md:pb-9">
        <div className="bg-flare-event-header col-span-full row-start-1 row-end-3 -mx-4 md:row-end-2 md:-mx-9 md:min-h-72" />

        {event.imageUrl && (
          <EventPoster
            title={event.title}
            imageUrl={event.imageUrl}
            className="col-start-1 row-start-1 mt-6 w-28 self-start md:row-end-3 md:mt-10 md:w-full"
          />
        )}

        <EventTags tags={event.tags} />
        <div
          className={`row-start-2 self-end pb-6 md:row-start-1 md:pt-24 md:pb-10 ${
            event.imageUrl ? 'col-start-1 pt-6 md:col-start-2' : 'col-span-full pt-16'
          }`}
        >
          <EventHeading event={event} />
        </div>

        <div
          className={`row-start-3 flex min-w-0 flex-col gap-6 pt-6 md:row-start-2 md:pt-7 ${
            event.imageUrl ? 'col-start-1 md:col-start-2' : 'col-span-full'
          }`}
        >
          <EventDateLocation schedule={event.schedule} location={event.location} />
          <EventDetailsTabs description={event.description} organizer={event.organizer} />
        </div>
      </HeroCard.Content>
      <HeroCard.Footer className="bg-surface border-separator sticky bottom-0 z-10 border-t px-4 py-4 md:static md:px-9 md:py-6">
        <EventActions event={event} />
      </HeroCard.Footer>
    </HeroCard>
  );
}
