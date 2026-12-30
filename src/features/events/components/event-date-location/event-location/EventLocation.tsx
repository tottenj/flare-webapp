import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { EventLocationModel } from '../../event-details/mapEventToDetailsViewModel';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';

export default function EventLocation({ location }: { location: EventLocationModel }) {
  return (
    <div className="flex items-center gap-4">
      <div
        aria-hidden="true"
        className="bg-surface-secondary text-surface-secondary-foreground flex size-15 shrink-0 items-center justify-center rounded-xl"
      >
        <FontAwesomeIcon icon={faLocationDot} className="text-xl" />
      </div>
      <div className="min-w-0">
        <p className="font-semibold wrap-break-word">{location.address}</p>
        <Link
          href={location.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Directions (opens in new tab)"
          className="text-accent text-sm underline"
        >
          Directions
        </Link>
      </div>
    </div>
  );
}
