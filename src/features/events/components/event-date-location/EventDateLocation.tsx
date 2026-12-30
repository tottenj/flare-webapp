import type { EventDetailsViewModel } from '../event-details/mapEventToDetailsViewModel';
import EventDate from './event-date/EventDate';
import EventLocation from './event-location/EventLocation';

export default function EventDateLocation({
  schedule,
  location,
}: Pick<EventDetailsViewModel, 'schedule' | 'location'>) {
  return (
    <div className="@container">
      <div className="grid gap-5 @lg:grid-cols-2">
        <EventDate schedule={schedule} />
        {location && <EventLocation location={location} />}
      </div>
    </div>
  );
}
