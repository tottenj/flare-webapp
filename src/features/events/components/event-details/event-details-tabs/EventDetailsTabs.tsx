import HeroTabs from '@/components/ui/HeroTabs/HeroTabs';
import EventOrganizer from '../../event-organizer/EventOrganizer';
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
      <HeroTabs.Panel id="organizer" className="px-0 pt-4">
        <EventOrganizer organizer={organizer} />
      </HeroTabs.Panel>
    </HeroTabs>
  );
}
