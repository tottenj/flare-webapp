import HeroTabs from '@/components/ui/HeroTabs/HeroTabs';
import ImageAvatar from '@/components/ui/ImageAvatar/ImageAvatar';
import type { EventDetailsViewModel } from '../mapEventToDetailsViewModel';

type EventDetailsTabsProps = Pick<EventDetailsViewModel, 'description' | 'organizer'>;

export default function EventDetailsTabs({ description, organizer }: EventDetailsTabsProps) {
  return (
    <HeroTabs variant="secondary">
      <HeroTabs.ListContainer>
        <HeroTabs.List aria-label="Event information">
          <HeroTabs.Tab id="about">
            About
            <HeroTabs.Indicator />
          </HeroTabs.Tab>
          <HeroTabs.Tab id="organizer">
            Organizer
            <HeroTabs.Indicator />
          </HeroTabs.Tab>
        </HeroTabs.List>
      </HeroTabs.ListContainer>
      <HeroTabs.Panel id="about" className="flex flex-col gap-4 px-0 pt-4">
        <p className="wrap-break-word whitespace-pre-line">{description}</p>
      </HeroTabs.Panel>
      <HeroTabs.Panel id="organizer" className="flex flex-col gap-4 px-0 pt-4">
        <div className="flex items-center gap-3">
          <ImageAvatar
            aria-hidden="true"
            className="shrink-0"
            size="lg"
            path={organizer.imagePath}
            fallback={organizer.name.charAt(0).toUpperCase()}
          />
          <p className="min-w-0 font-semibold wrap-break-word">{organizer.name}</p>
        </div>
        {organizer.description && (
          <p className="wrap-break-word whitespace-pre-line">{organizer.description}</p>
        )}
      </HeroTabs.Panel>
    </HeroTabs>
  );
}
