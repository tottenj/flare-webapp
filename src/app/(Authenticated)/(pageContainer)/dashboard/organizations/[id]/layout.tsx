import WorkspaceSidebar from '@/features/org-workspace/components/workspaceSideBar/WorkspaceSidebar';

export default function OrganizationLayout({
  children,
  params,
}: LayoutProps<'/dashboard/organizations/[id]'>) {
  // Don't await params here: it's URL data, and awaiting it in the layout would
  // tie the whole workspace shell to one org id. The sidebar resolves it inside
  // its own Suspense boundaries so the frame stays in the shared App Shell.
  return (
    <div className="flex flex-col gap-6 md:flex-row md:gap-8">
      <WorkspaceSidebar params={params} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
