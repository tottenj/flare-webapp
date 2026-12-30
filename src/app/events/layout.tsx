import NavBar from '@/components/navBar/NavBar';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      {/* Cancels the nav bar's bottom margin, so an event's dark header touches it. */}
      <main className="-mt-8 flex flex-1 flex-col">{children}</main>
    </>
  );
}
