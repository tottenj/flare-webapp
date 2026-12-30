import PageContainer from '@/components/layout/PageContainer';
import NavBar from '@/components/navBar/NavBar';
import EventDetails from '@/features/events/components/event-details/EventDetails';
import { mapEventToDetailsViewModel } from '@/features/events/components/event-details/mapEventToDetailsViewModel';
import type { EventDetailsDto } from '@/features/events/schemas/eventDetailsDtoSchema';

const sampleEvent: EventDetailsDto = {
  id: 'SampleEventId',
  status: 'PUBLISHED',
  title: 'Sample Event Title',
  description: 'Sample event description',
  startsAt: new Date().toDateString(),
  endsAt: null,
  timezone: 'UTC',
  location: {
    address: 'Sample address',
    placeId: 'SamplePlaceId',
  },
  pricing: {
    maxCents: 1000,
    minCents: 500,
    type: 'FIXED',
    currency: 'USD',
  },
  ageRestriction: 'AGE_18_PLUS',
  imagePath: '/stockEvent.jpg',
  category: 'ADVOCACY_EDUCATION',
  tags: [
    { id: 'SampleTagId1', label: 'workshop' },
    { id: 'SampleTagId2', label: 'community' },
  ],
  ticketLink: 'https://example.com/tickets',
  organization: {
    id: 'SampleOrganizationId',
    name: 'Sample Organization Name',
    description: 'Sample organization description',
    imagePath: null,
    website: 'https://example.com',
  },
};

export default function TestPage() {
  return (
    <>
      <NavBar />
      <PageContainer>
        <EventDetails event={mapEventToDetailsViewModel(sampleEvent, sampleEvent.imagePath)} />
      </PageContainer>
    </>
  );
}
