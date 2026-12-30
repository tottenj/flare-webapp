import { Chip } from '@heroui/react';
import type { EventDetailsViewModel } from '../event-details/mapEventToDetailsViewModel';

export default function EventTags({ tags }: Pick<EventDetailsViewModel, 'tags'>) {
  if (tags.length === 0) return null;

  return (
    <ul aria-label="Tags" className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="max-w-full">
          <Chip className="max-w-full">
            <Chip.Label className="truncate">{tag}</Chip.Label>
          </Chip>
        </li>
      ))}
    </ul>
  );
}
