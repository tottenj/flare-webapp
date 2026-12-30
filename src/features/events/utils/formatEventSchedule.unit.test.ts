import { formatEventSchedule } from './formatEventSchedule';

const TORONTO = 'America/Toronto';

describe('formatEventSchedule', () => {
  it("uses the event's timezone and leaves the end date off an overnight event", () => {
    const result = formatEventSchedule(
      '2026-11-15T02:00:00.000Z',
      '2026-11-15T07:00:00.000Z',
      TORONTO
    );

    expect(result.monthLabel).toBe('Nov');
    expect(result.dayLabel).toBe('14');
    expect(result.dateLabel).toBe('Saturday, November 14');
    expect(result.timeLabel).toMatch(/^9:00\sPM – 2:00\sAM EST$/);
  });

  it('shows only the start time when there is no end', () => {
    const result = formatEventSchedule('2026-11-15T02:00:00.000Z', null, TORONTO);

    expect(result.timeLabel).toMatch(/^9:00\sPM EST$/);
  });

  it('includes the end date when the event lasts a day or more', () => {
    const result = formatEventSchedule(
      '2026-11-15T02:00:00.000Z',
      '2026-11-16T22:00:00.000Z',
      TORONTO
    );

    expect(result.timeLabel).toMatch(/^9:00\sPM – Mon, Nov 16, 5:00\sPM EST$/);
  });
});
