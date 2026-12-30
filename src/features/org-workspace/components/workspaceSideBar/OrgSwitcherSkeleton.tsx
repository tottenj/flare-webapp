export default function OrgSwitcherSkeleton() {
  return (
    <div aria-hidden>
      <p className="text-muted text-xs font-medium">Organization</p>
      <div className="bg-default h-5 w-32 animate-pulse rounded motion-reduce:animate-none" />
    </div>
  );
}
