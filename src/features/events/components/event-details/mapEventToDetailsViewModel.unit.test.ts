import { mapEventToDetailsViewModel } from './mapEventToDetailsViewModel';
const event: Parameters<typeof mapEventToDetailsViewModel>[0] = {
  title: 'Queer Dance Party',
  description: 'A night for dancing.',
  category: 'NIGHTLIFE',
  ageRestriction: 'AGE_19_PLUS',
  startsAt: '2026-11-15T02:00:00.000Z',
  endsAt: null,
  timezone: 'America/Toronto',
  organization: { id: 'org-1', name: 'Together Toronto' },
  location: { address: 'Church St & Wellesley St', placeId: 'place-1' },
  pricing: { type: 'FREE', minCents: null, maxCents: null, currency: 'CAD' },
  tags: [],
  ticketLink: null,
};

describe('mapEventToDetailsViewModel', () => {
  it('turns the event into display-ready labels', () => {
    expect(mapEventToDetailsViewModel(event, 'https://example.com/poster.jpg')).toMatchObject({
      title: 'Queer Dance Party',
      imageUrl: 'https://example.com/poster.jpg',
      categoryLabel: 'Nightlife',
      ageLabel: '19+',
      organizerName: 'Together Toronto',
      schedule: { dateLabel: 'Saturday, November 14' },
    });
  });

  it('builds an encoded directions link for the exact place', () => {
    const { location } = mapEventToDetailsViewModel(event, null);
    const params = new URL(location!.directionsUrl).searchParams;

    expect(params.get('destination')).toBe('Church St & Wellesley St');
    expect(params.get('destination_place_id')).toBe('place-1');
  });

  it('has no location when the event has no address', () => {
    const withoutAddress = { ...event, location: { address: null, placeId: 'place-1' } };

    expect(mapEventToDetailsViewModel(withoutAddress, null).location).toBeNull();
  });
});
