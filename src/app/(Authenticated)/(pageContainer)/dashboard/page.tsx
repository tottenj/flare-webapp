import UserDashboardShell from '@/components/dashboard/userDashboardShell/UserDashboardShell';
import Skeleton from '@/components/skeletons/BaseSkeleton/BaseSkeleton';
import { Suspense } from 'react';

export default function DashboardPage() {
  return (
    <Suspense fallback={<Skeleton className="h-64 w-full" />}>
      <UserDashboardShell />
    </Suspense>
  );
}
