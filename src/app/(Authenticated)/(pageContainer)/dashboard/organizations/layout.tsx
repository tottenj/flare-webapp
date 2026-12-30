import { Suspense } from 'react';
import WorkspaceBreadCrumb from '@/features/org-workspace/components/workspaceBreadCrumb/WorkspaceBreadCrumb';
import { UserContextService } from '@/lib/services/userContextService/userContextService';

export default function OrganizationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <Suspense fallback={<div className="h-5" />}>
        <LoadedBreadCrumb />
      </Suspense>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

async function LoadedBreadCrumb() {
  const ctx = await UserContextService.getContext();
  const orgNames = Object.fromEntries(
    (ctx?.organizationMemberships ?? []).map(({ organization }) => [
      organization.id,
      organization.orgName,
    ])
  );

  return <WorkspaceBreadCrumb orgNames={orgNames} />;
}
