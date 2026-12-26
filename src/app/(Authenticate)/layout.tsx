import FlareLogo from '@/components/flare/configurableLogo/ConfigurableLogo';
import PageContainer from '@/components/layout/PageContainer';
import { ThemeToggle } from '@/components/ui/ThemeToggle/ThemeToggle';
import Link from 'next/link';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="relative flex w-full justify-center p-4">
        <Link href="/events">
          <FlareLogo size={60} showTagline />
        </Link>
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
      </div>
      <PageContainer>{children}</PageContainer>
    </>
  );
}
