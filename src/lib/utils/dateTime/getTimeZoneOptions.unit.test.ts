import { getTimeZoneOptions } from './getTimeZoneOptions';

describe('getTimeZoneOptions', () => {
  it('labels each timezone by city and name', () => {
    const options = getTimeZoneOptions('America/Toronto');

    expect(options).toContainEqual({
      value: 'America/Toronto',
      label: 'Toronto (Eastern Time)',
    });
    expect(options.find(({ value }) => value === 'America/New_York')?.label).toMatch(/^New York/);
  });

  it.each(['UTC', 'America/Toronto', 'US/Pacific'])(
    'lists the selected timezone exactly once (%s)',
    (selected) => {
      const matches = getTimeZoneOptions(selected).filter(({ value }) => value === selected);
      expect(matches).toHaveLength(1);
    }
  );
});
