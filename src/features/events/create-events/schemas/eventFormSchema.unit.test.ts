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
