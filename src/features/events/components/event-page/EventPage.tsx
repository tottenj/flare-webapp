import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import Link from 'next/link';
import HeroSeparator from '@/components/ui/HeroSeparator/HeroSeparator';
import PageHeading from '@/components/ui/PageHeading/PageHeading';
import EventActions from '../event-actions/EventActions';
import EventDateLocation from '../event-date-location/EventDateLocation';
import type { EventDetailsViewModel } from '../event-details/mapEventToDetailsViewModel';
import EventHeading from '../event-heading/EventHeading';
import EventOrganizer from '../event-organizer/EventOrganizer';
import EventPoster from '../event-poster/EventPoster';
import FullPosterButton from '../event-poster/FullPosterButton';
import EventTags from '../event-tags/EventTags';
import ShareEventButton from '../share-event-button/ShareEventButton';

/**
 * Small screens: one column, where each header part paints its own dark background and the actions
 * stick to the bottom. Large screens: a grid with empty outer columns, so the dark band can span
 * the full width while the content lines up with PageContainer.
 */
export default function EventPage({ event }: { event: EventDetailsViewModel }) {
  const { title, imageUrl } = event;
  const headerPart = 'bg-flare-event-header px-4 lg:bg-transparent lg:px-0';

  return (
    <article className="flex flex-1 flex-col lg:grid lg:flex-none lg:grid-cols-[minmax(1rem,1fr)_280px_minmax(0,968px)_minmax(1rem,1fr)] lg:grid-rows-[auto_auto_auto_1fr] lg:pb-16">
      <div className="bg-flare-event-header col-span-full row-start-1 row-end-3 hidden lg:block" />

      <div
        className={clsx(
          headerPart,
          'dark text-flare-event-header-foreground flex items-center justify-between gap-4 pt-4 lg:col-start-2 lg:col-end-4 lg:row-start-1 lg:pt-6'
        )}
      >
        <Link href="/" className="flex items-center gap-2 py-2 font-semibold hover:underline">
          <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" className="text-sm" />
          All events
        </Link>
        <ShareEventButton title={title} />
      </div>

      {imageUrl && (
        <div
          className={clsx(
            headerPart,
            'flex items-end gap-3 pt-4 lg:col-start-2 lg:row-start-2 lg:row-end-4 lg:flex-col lg:items-center'
          )}
        >
          <EventPoster title={title} imageUrl={imageUrl} className="w-28 shrink-0 lg:w-full" />
          <FullPosterButton
            title={title}
            imageUrl={imageUrl}
            className="text-flare-event-header-foreground hover:bg-flare-event-header-foreground/10 data-pressed:bg-flare-event-header-foreground/10 lg:text-foreground lg:hover:bg-default lg:data-pressed:bg-default"
          />
        </div>
      )}

      <div
        className={clsx(
          headerPart,
          'pt-6 pb-8 lg:col-end-4 lg:row-start-2 lg:min-h-56 lg:pt-10 lg:pb-12',
          imageUrl ? 'lg:col-start-3 lg:pl-10' : 'lg:col-start-2'
        )}
      >
        <EventHeading event={event} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-8 px-4 py-8 lg:col-start-3 lg:row-start-3 lg:row-end-5 lg:pr-0 lg:pl-10">
        <EventDateLocation schedule={event.schedule} location={event.location} />
        <HeroSeparator />
        <section className="flex flex-col gap-4">
          <PageHeading headingLevel={2} headingSize="sm">
            About
          </PageHeading>
          <p className="wrap-break-word whitespace-pre-line">{event.description}</p>
          <EventTags tags={event.tags} />
        </section>
        <section className="flex flex-col gap-4">
          <PageHeading headingLevel={2} headingSize="sm">
            Organizer
          </PageHeading>
          <EventOrganizer organizer={event.organizer} />
        </section>
      </div>

      <div
        className={clsx(
          'bg-surface border-separator sticky bottom-0 z-10 border-t p-4 lg:static lg:col-start-2 lg:row-start-4 lg:self-start lg:rounded-2xl lg:border lg:p-5',
          imageUrl ? 'lg:mt-4' : 'lg:mt-8'
        )}
      >
        <EventActions event={event} stacked />
      </div>
    </article>
  );
}
