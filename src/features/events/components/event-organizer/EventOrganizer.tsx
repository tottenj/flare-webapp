import Link from 'next/link';
import HeroAvatar from '@/components/ui/HeroAvatar/HeroAvatar';
import type { EventDetailsViewModel } from '../event-details/mapEventToDetailsViewModel';

// The live preview renders this in the browser, so it can't use ImageAvatar, which is server-only.
export default function EventOrganizer({ organizer }: Pick<EventDetailsViewModel, 'organizer'>) {
  const { name, description, imageUrl, website } = organizer;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <HeroAvatar aria-hidden="true" className="shrink-0" size="lg">
          {imageUrl && <HeroAvatar.Image alt="" src={imageUrl} />}
          <HeroAvatar.Fallback>{name.charAt(0).toUpperCase()}</HeroAvatar.Fallback>
        </HeroAvatar>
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
