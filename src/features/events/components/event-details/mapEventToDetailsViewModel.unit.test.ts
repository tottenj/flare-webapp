import { mapEventToDetailsViewModel } from './mapEventToDetailsViewModel';
const event: Parameters<typeof mapEventToDetailsViewModel>[0] = {
  id: 'event-1',
  title: 'Queer Dance Party',
  description: 'A night for dancing.',
  category: 'NIGHTLIFE',
  ageRestriction: 'AGE_19_PLUS',
  startsAt: '2026-11-15T02:00:00.000Z',
  endsAt: null,
  timezone: 'America/Toronto',
  organization: {
    id: 'org-1',
    name: 'Together Toronto',
    description: 'We host community nights.',
    imagePath: 'orgs/pic.jpg',
    website: 'https://together.example.com',
  },
  location: { address: 'Church St & Wellesley St', placeId: 'place-1' },
  pricing: { type: 'RANGE', minCents: 1500, maxCents: 2500, currency: 'CAD' },
  tags: [{ id: 'tag-1', label: 'dance' }],
  ticketLink: null,
};

describe('mapEventToDetailsViewModel', () => {
  it('turns the event into display-ready labels', () => {
    expect(
      mapEventToDetailsViewModel(
        event,
        'https://example.com/poster.jpg',
        undefined,
        'https://example.com/org.jpg'
      )
    ).toMatchObject({
      title: 'Queer Dance Party',
      description: 'A night for dancing.',
      tags: ['dance'],
      imageUrl: 'https://example.com/poster.jpg',
      price: { amount: '$15 – $25', currency: 'CAD' },
      ticketLink: null,
      isSaved: false,
      categoryLabel: 'Nightlife',
      ageLabel: '19+',
      organizer: {
        name: 'Together Toronto',
        description: 'We host community nights.',
        imageUrl: 'https://example.com/org.jpg',
      },
      schedule: { dateLabel: 'Saturday, November 14' },
    });
  });

  it("lets everyone save except members of the event's organization", () => {
    const canSave = (orgIds?: string[]) =>
      mapEventToDetailsViewModel(event, null, orgIds && { userId: 'user-1', orgIds }).canSave;

    expect(canSave()).toBe(true);
    expect(canSave(['other-org'])).toBe(true);
    expect(canSave(['other-org', 'org-1'])).toBe(false);
  });

  it('links only to organizer websites that are web pages', () => {
    const website = (url: string | null) =>
      mapEventToDetailsViewModel(
        { ...event, organization: { ...event.organization, website: url } },
        null
      ).organizer.website;

    expect(website('https://together.example.com')).toBe('https://together.example.com');
    expect(website('javascript:alert(1)')).toBeNull();
    expect(website(null)).toBeNull();
  });

  it('leaves the currency off prices without a number', () => {
    const free = { ...event, pricing: { ...event.pricing, type: 'FREE' as const } };

    expect(mapEventToDetailsViewModel(free, null).price).toEqual({
      amount: 'Free',
      currency: null,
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
