import PageHeading from '@/components/ui/PageHeading/PageHeading';
import type { EventDetailsViewModel } from '../event-details/mapEventToDetailsViewModel';

type EventHeadingProps = {
  event: Pick<EventDetailsViewModel, 'title' | 'categoryLabel' | 'ageLabel' | 'organizer'>;
};

/** Place it on the dark event header: its text stays light in both themes. */
export default function EventHeading({ event }: EventHeadingProps) {
  return (
    <div className="dark text-flare-event-header-foreground @container wrap-break-word">
      <PageHeading
        headingSize="container"
        accentText={`${event.categoryLabel} · ${event.ageLabel}`}
        subText={
          <span className="text-flare-event-header-foreground font-semibold">
            {event.organizer.name}
          </span>
        }
      >
        {event.title}
      </PageHeading>
    </div>
  );
}
