import EventCardContainer from '@/components/events/EventCard/EventCardContainer';
import EventCardSkeleton from '@/components/events/EventCard/presentational/EventCardSkeleton';
import ModalRouter from '@/components/modals/ModalRouter/ModalRouter';
import {
  EventModalSearchParams,
  EventModalSearchParamsSchema,
} from '@/lib/schemas/routes/eventModalSearchParamsSchema';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import { EventViewer } from '@/lib/types/EventViewer';
import { Suspense } from 'react';

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ eventId: string }>;
  searchParams?: Promise<EventModalSearchParams>;
}) {
  const { eventId } = await params;
  const searchRaw = await searchParams;
  const search = EventModalSearchParamsSchema.safeParse(searchRaw);
  const returnTo = search.success ? search.data.returnTo : undefined;
  const ctx = await UserContextService.getContext();
  const viewer: EventViewer | undefined = ctx
    ? {
        userId: ctx.actor.userId,
        orgIds: ctx.organizationMemberships.map(({ organization }) => organization.id),
      }
    : undefined;

  return (
    <>
      <ModalRouter returnTo={returnTo} returnToFallback="/events" modalProps={{ size: '5xl' }}>
        <Suspense
          fallback={<EventCardSkeleton/>}
        >
          <EventCardContainer eventId={eventId} viewer={viewer} />
        </Suspense>
      </ModalRouter>
    </>
  );
}
