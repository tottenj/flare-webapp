import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import EventPage from '@/features/events/components/event-page/EventPage';
import EventPageSkeleton from '@/features/events/components/event-page/EventPageSkeleton';
import { getEventDetails } from '@/features/events/queries/getEventDetails';

type EventRouteProps = PageProps<'/events/[eventId]'>;

export async function generateMetadata({ params }: EventRouteProps): Promise<Metadata> {
  const { eventId } = await params;
  const event = await getEventDetails(eventId);
  return { title: event ? `${event.title} | Flare` : 'Event not found | Flare' };
}

// Don't await params here: every event shares this shell, so it can show the moment a link is clicked.
export default function Page({ params }: EventRouteProps) {
  return (
    <Suspense fallback={<EventPageSkeleton />}>
      <LoadedEvent params={params} />
    </Suspense>
  );
}

async function LoadedEvent({ params }: Pick<EventRouteProps, 'params'>) {
  const { eventId } = await params;
  const event = await getEventDetails(eventId);
  if (!event) notFound();

  return <EventPage event={event} />;
}
