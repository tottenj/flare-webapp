import { Suspense } from 'react';
import WorkspaceNavLinks, { WorkspaceNavLinksFallback } from './WorkspaceNavLinks';
import OrgSwitcher, { OrgSwitcherSkeleton } from './OrgSwitcher';

type WorkspaceSidebarProps = {
  params: Promise<{ id: string }>;
};

/**
 * Static frame: rendered into the shared App Shell for every org.
 * Anything that depends on the org id (URL data) or the session lives behind
 * its own Suspense boundary with a fallback shaped like the real content.
 */
export default function WorkspaceSidebar({ params }: WorkspaceSidebarProps) {
  return (
    <aside
      aria-label="Organization workspace"
      className="flex shrink-0 flex-col gap-4 md:sticky md:top-6 md:w-60 md:self-start"
    >
      <Suspense fallback={<OrgSwitcherSkeleton />}>
        <OrgSwitcher params={params} />
      </Suspense>

      <nav aria-label="Workspace sections">
        <Suspense fallback={<WorkspaceNavLinksFallback />}>
          <WorkspaceNavLinks />
        </Suspense>
      </nav>
    </aside>
  );
}
