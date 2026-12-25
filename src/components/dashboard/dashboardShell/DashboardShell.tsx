import AdminDashboardShell from '@/components/dashboard/adminDashboardShell/AdminDashboardShell';
import UserDashboardShell from '@/components/dashboard/userDashboardShell/UserDashboardShell';
import { UserContextService } from '@/lib/services/userContextService/userContextService';

export default async function DashboardShell() {
  const context = await UserContextService.requireUser();

  return context.flags.isAdmin ? <AdminDashboardShell /> : <UserDashboardShell />;
}
