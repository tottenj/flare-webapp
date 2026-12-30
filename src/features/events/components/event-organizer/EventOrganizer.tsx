import Link from 'next/link';
import ImageAvatar from '@/components/ui/ImageAvatar/ImageAvatar';
import type { EventDetailsViewModel } from '../event-details/mapEventToDetailsViewModel';

export default function EventOrganizer({ organizer }: Pick<EventDetailsViewModel, 'organizer'>) {
  const { name, description, imagePath, website } = organizer;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <ImageAvatar
          aria-hidden="true"
          className="shrink-0"
          size="lg"
          path={imagePath}
          fallback={name.charAt(0).toUpperCase()}
        />
        <p className="min-w-0 font-semibold wrap-break-word">{name}</p>
      </div>
      {description && <p className="wrap-break-word whitespace-pre-line">{description}</p>}
      {website && (
        <Link
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Website (opens in new tab)"
          className="text-accent self-start text-sm underline"
        >
          Website
        </Link>
      )}
    </div>
  );
}
