import clsx from 'clsx';
import Image from 'next/image';

type EventPosterProps = {
  title: string;
  imageUrl: string;
  /** Sets the width and position. The poster is meant for widths up to 280px. */
  className?: string;
};

export default function EventPoster({ title, imageUrl, className }: EventPosterProps) {
  return (
    <div className={clsx('relative aspect-2/3 overflow-hidden rounded-xl shadow-lg', className)}>
      <Image
        fill
        sizes="(min-width: 768px) 280px, 112px"
        className="object-cover"
        src={imageUrl}
        alt={`${title} poster`}
      />
    </div>
  );
}
