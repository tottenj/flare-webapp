import { emptyEventForm, eventFormSchema } from './eventFormSchema';

const START = '2026-11-14T21:00:00-05:00[America/Toronto]';

function getErrors(values: object) {
  const result = eventFormSchema.safeParse({ ...emptyEventForm, ...values });
  return Object.fromEntries(
    result.error?.issues.map(({ path, message }) => [path.join('.'), message]) ?? []
  );
}

describe('eventFormSchema schedule', () => {
  it.each([undefined, null])('requires a start (%s)', (startDateTime) => {
    expect(getErrors({ startDateTime })).toHaveProperty(
      'startDateTime',
      'Start date and time is required'
    );
  });

  it.each([undefined, null, '2026-11-15T02:00:00-05:00[America/Toronto]'])(
    'accepts no end, or one after the start (%s)',
    (endDateTime) => {
      expect(getErrors({ startDateTime: START, endDateTime })).not.toHaveProperty('endDateTime');
    }
  );

  // The other fields are empty in these, so the error doesn't wait for them.
  it.each([START, '2026-11-14T20:00:00-05:00[America/Toronto]'])(
    'rejects an end that is not after the start (%s)',
    (endDateTime) => {
      expect(getErrors({ startDateTime: START, endDateTime })).toMatchObject({
        eventName: 'Event name is required',
        endDateTime: 'The end must be after the start',
      });
    }
  );

  it('does not compare the end with a missing start', () => {
    expect(getErrors({ endDateTime: START })).not.toHaveProperty('endDateTime');
  });
});

describe('eventFormSchema ticket link', () => {
  it.each([undefined, '', '  ', 'https://example.com/tickets', ' http://example.com '])(
    'accepts no link, or a web page (%s)',
    (ticketLink) => {
      expect(getErrors({ ticketLink })).not.toHaveProperty('ticketLink');
    }
  );

  it.each(['example.com', 'mailto:hi@example.com', 'javascript:alert(1)'])(
    'rejects anything else (%s)',
    (ticketLink) => {
      expect(getErrors({ ticketLink })).toHaveProperty(
        'ticketLink',
        'Enter a full link, starting with https://'
      );
    }
  );
});

// The other fields are empty in these, so the errors don't wait for them.
describe('eventFormSchema price', () => {
  it.each([
    { priceType: 'FREE' },
    { priceType: 'PWYC' },
    { priceType: 'FIXED', minPrice: 25 },
    // Left over from a range, and ignored when the event is saved.
    { priceType: 'FIXED', minPrice: 25, maxPrice: 10 },
    { priceType: 'RANGE', minPrice: 0, maxPrice: 20 },
  ])('accepts %j', (values) => {
    const errors = getErrors(values);
    expect(errors).not.toHaveProperty('minPrice');
    expect(errors).not.toHaveProperty('maxPrice');
  });

  it('requires the amounts the price type needs', () => {
    expect(getErrors({ priceType: 'FIXED' })).toHaveProperty('minPrice', 'Enter a price');
    expect(getErrors({ priceType: 'FIXED' })).not.toHaveProperty('maxPrice');
    expect(getErrors({ priceType: 'RANGE' })).toMatchObject({
      minPrice: 'Enter a price',
      maxPrice: 'Enter a price',
    });
  });

  it.each([20, 10])('rejects a maximum of %d with a minimum of 20', (maxPrice) => {
    expect(getErrors({ priceType: 'RANGE', minPrice: 20, maxPrice })).toHaveProperty(
      'maxPrice',
      'The maximum must be more than the minimum'
    );
  });
});
