import { Suspense } from 'react';
import OrgSwitcher from '@/features/org-workspace/components/workspaceSideBar/OrgSwitcher';
import OrgSwitcherSkeleton from '@/features/org-workspace/components/workspaceSideBar/OrgSwitcherSkeleton';
import WorkspaceDrawer from '@/features/org-workspace/components/workspaceSideBar/WorkspaceDrawer';

export default function OrganizationLayout({
  children,
  params,
}: LayoutProps<'/dashboard/organizations/[id]'>) {

  return (
    <div className="flex flex-col gap-6">
      <WorkspaceDrawer
        organization={
          <Suspense fallback={<OrgSwitcherSkeleton />}>
            <OrgSwitcher params={params} />
          </Suspense>
        }
      />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
