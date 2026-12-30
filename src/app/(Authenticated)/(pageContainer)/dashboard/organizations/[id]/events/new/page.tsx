import { Suspense } from 'react';
import GeneralLoader from '@/components/loading/GeneralLoader';
import NewEvent from '@/features/events/create-events/components/new-event/NewEvent';
import { workspaceHref } from '@/features/org-workspace/lib/workspaceNavItems';
import { UserContextService } from '@/lib/services/userContextService/userContextService';

type NewEventPageProps = PageProps<'/dashboard/organizations/[id]/events/new'>;

export default function NewEventPage({ params }: NewEventPageProps) {
  return (
    <Suspense fallback={<GeneralLoader />}>
      <LoadedNewEvent params={params} />
    </Suspense>
  );
}

async function LoadedNewEvent({ params }: Pick<NewEventPageProps, 'params'>) {
  const { id } = await params;
  const { membership } = await UserContextService.requireOrg(id);

  return (
    <NewEvent
      organizerName={membership.organization.orgName}
      backHref={workspaceHref(id, 'events')}
    />
  );
}
