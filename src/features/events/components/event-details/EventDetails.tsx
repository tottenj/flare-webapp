import PageHeading from '@/components/ui/PageHeading/PageHeading';
import EventDetailsTabs from './event-details-tabs/EventDetailsTabs';
import Image from 'next/image';
import type { EventDetailsViewModel } from './mapEventToDetailsViewModel';
import HeroCard from '@/components/ui/HeroCard/HeroCard';
import EventActions from '../event-actions/EventActions';
import EventDateLocation from '../event-date-location/EventDateLocation';
import { Chip } from '@heroui/react';

export default function EventDetails({ event }: { event: EventDetailsViewModel }) {
  return (
    <HeroCard className="gap-0 overflow-clip p-0">
      <HeroCard.Content className="grid grid-cols-1 gap-0 px-4 pb-6 md:grid-cols-[280px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-10 md:px-9 md:pb-9">
        <div className="bg-flare-event-header col-span-full row-start-1 row-end-3 -mx-4 md:row-end-2 md:-mx-9 md:min-h-72" />

        {event.imageUrl && (
          <div className="relative col-start-1 row-start-1 mt-6 aspect-2/3 w-28 self-start overflow-hidden rounded-xl shadow-lg md:row-end-3 md:mt-10 md:w-full">
            <Image
              fill
              sizes="(min-width: 768px) 280px, 112px"
              className="object-cover"
              src={event.imageUrl}
              alt={`${event.title} poster`}
            />
          </div>
        )}

        {event.tags.length > 0 && (
          <ul aria-label="Tags" className="flex flex-wrap gap-2">
            {event.tags.map((tag) => (
              <li key={tag} className="max-w-full">
                <Chip className="max-w-full">
                  <Chip.Label className="truncate">{tag}</Chip.Label>
                </Chip>
              </li>
            ))}
          </ul>
        )}
        <div
          className={`dark text-flare-event-header-foreground row-start-2 self-end pb-6 wrap-break-word md:row-start-1 md:pt-24 md:pb-10 ${
            event.imageUrl ? 'col-start-1 pt-6 md:col-start-2' : 'col-span-full pt-16'
          }`}
        >
          <PageHeading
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
