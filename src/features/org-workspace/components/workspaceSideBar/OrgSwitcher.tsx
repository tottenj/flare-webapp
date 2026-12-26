import { UserContextService } from '@/lib/services/userContextService/userContextService';

type OrgSwitcherProps = {
  params: Promise<{ id: string }>;
};

/**
 * Async server component: always render inside <Suspense>.
 *
 * TODO(org-switcher): replace the placeholder with real data.
 *   1. Read the session outside any cached scope (cookies() / auth helper).
 *   2. Call a service (e.g. orgMembershipService.listForActor(actor)) that hits the DAL.
 *      Wrap the data call in a 'use cache' function keyed by the user id (passed in,
 *      not read inside) with cacheTag(`user-orgs:${userId}`) so the list lands in the
 *      App Shell. Session data is per-user, not per-link, so it doesn't break sharing.
 *   3. Await params last and only to pick the selected org; that's the only URL data here.
 *   4. Render a client <Dropdown> (HeroUI v3) that router.push()es to the chosen org,
 *      keeping the current section segment.
 *   Call revalidateTag(`user-orgs:${userId}`) from membership/org-create actions.
 */
export default async function OrgSwitcher({ params }: OrgSwitcherProps) {
  const { id } = await params;
  const { ctx, membership } = await UserContextService.requireOrg(id);
  const { organization } = membership;

  return (
    <div className="border-separator bg-surface rounded-xl border px-3 py-2.5">
      <p className="text-muted text-xs font-medium">Organization</p>
      <p className="text-foreground truncate text-sm font-semibold">{organization.orgName}</p>
    </div>
  );
}

export function OrgSwitcherSkeleton() {
  return (
    <div className="border-separator bg-surface rounded-xl border px-3 py-2.5" aria-hidden>
      <p className="text-muted text-xs font-medium">Organization</p>
      <div className="bg-default mt-1 h-5 w-32 animate-pulse rounded motion-reduce:animate-none" />
    </div>
  );
}
