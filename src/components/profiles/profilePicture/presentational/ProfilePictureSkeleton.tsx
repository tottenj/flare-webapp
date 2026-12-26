export default function ProfilePictureSkeleton({ size }: { size: number }) {
  return (
    <div
      className="bg-content3 aspect-square animate-pulse rounded-full"
      style={{ width: size, height: size }}
    />
  );
}
