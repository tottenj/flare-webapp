import { emptyEventForm } from '../../schemas/eventFormSchema';
import { mapEventFormToPreview } from './mapEventFormToPreview';

describe('mapEventFormToPreview', () => {
  it('shows the typed name and description with the organization', () => {
    const preview = mapEventFormToPreview(
      { eventName: ' Queer Dance Party ', eventDescription: 'Three DJs.\n\nOne big floor.' },
      'Together Toronto'
    );

    expect(preview).toMatchObject({
      title: 'Queer Dance Party',
      description: 'Three DJs.\n\nOne big floor.',
      organizer: { name: 'Together Toronto' },
    });
  });

  it.each([emptyEventForm, { eventName: '  ', eventDescription: '\n' }, {}])(
    'uses placeholders when nothing is typed',
    (values) => {
      expect(mapEventFormToPreview(values, 'Together Toronto')).toMatchObject({
        title: 'Your event name',
        description: 'Your description will appear here.',
        categoryLabel: 'Category',
        ageLabel: 'Ages',
        schedule: { dateLabel: 'Date not set', timeLabel: 'Time not set' },
        location: null,
        tags: [],
        price: { amount: 'Price not set', currency: null },
      });
    }
  );

  it.each([
    [{ priceType: 'FREE' }, 'Free', null],
    [{ priceType: 'PWYC' }, 'Pay What You Can', null],
    // Amounts typed for another price type don't show.
    [{ priceType: 'FREE', minPrice: 20 }, 'Free', null],
    [{ priceType: 'FIXED' }, 'Price not set', null],
    [{ priceType: 'FIXED', minPrice: 12.5 }, '$12.50', 'CAD'],
    [{ priceType: 'RANGE', minPrice: 20 }, 'Price not set', null],
    [{ priceType: 'RANGE', minPrice: 20, maxPrice: 35 }, '$20 – $35', 'CAD'],
  ] as const)('shows the price for %j as "%s"', (values, amount, currency) => {
    expect(mapEventFormToPreview(values, 'Together Toronto').price).toEqual({ amount, currency });
  });

  it('shows the tags', () => {
    expect(mapEventFormToPreview({ tags: ['drag', 'dance'] }, 'Together Toronto').tags).toEqual([
      'drag',
      'dance',
    ]);
  });

  it('shows the address with directions to it', () => {
    const location = { placeId: 'place-1', address: '519 Church St', lat: 43.66, lng: -79.38 };

    expect(mapEventFormToPreview({ location }, 'Together Toronto').location).toEqual({
      address: '519 Church St',
      directionsUrl:
        'https://www.google.com/maps/dir/?api=1&destination=519+Church+St&destination_place_id=place-1',
    });
  });

  it('labels the category and ages the way the published event does', () => {
    expect(
      mapEventFormToPreview(
        { category: 'WELLNESS', ageRestriction: 'AGE_19_PLUS' },
        'Together Toronto'
      )
    ).toMatchObject({ categoryLabel: 'Health & Wellness', ageLabel: '19+' });
  });

  it.each([
    [null, '9:00 PM EST'],
    ['2026-11-15T02:00:00-05:00[America/Toronto]', '9:00 PM – 2:00 AM EST'],
  ])('shows the schedule in its own timezone, with or without an end', (endDateTime, timeLabel) => {
    expect(
      mapEventFormToPreview(
        { startDateTime: '2026-11-14T21:00:00-05:00[America/Toronto]', endDateTime },
        'Together Toronto'
      ).schedule
    ).toEqual({
      monthLabel: 'Nov',
      dayLabel: '14',
      dateLabel: 'Saturday, November 14',
      timeLabel,
    });
  });

  it.each([
    [' https://example.com/tickets ', 'https://example.com/tickets'],
    ['https:', null],
    ['example.com', null],
    ['javascript:alert(1)', null],
  ])('links to tickets only once the link works (%s)', (ticketLink, expected) => {
    expect(mapEventFormToPreview({ ticketLink }, 'Together Toronto').ticketLink).toBe(expected);
  });

  it('offers no saving, or tickets without a link', () => {
    expect(mapEventFormToPreview(emptyEventForm, 'Together Toronto')).toMatchObject({
      canSave: false,
      ticketLink: null,
    });
  });
});
