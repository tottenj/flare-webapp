import MainBannerMenuContainer from '@/components/banners/mainBanner/MainBannerMenuContainer';

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-col items-end gap-4">
      <MainBannerMenuContainer />
      <div className="flex flex-1 items-center">{children}</div>
    </div>
  );
}
