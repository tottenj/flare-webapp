import { formatDateTime } from '@/lib/utils/ui/formatDateTime/formatDateTime';

describe('formatDateTime', () => {
  it("uses the event's timezone, even when the UTC date is a day later", () => {
    const result = formatDateTime('2026-02-16T00:00:00Z', 'America/Toronto');

    expect(result.dateLabel).toBe('Sun, Feb 15');
    expect(result.timeLabel).toMatch(/^7:00\sPM$/);
    expect(result.timezoneLabel).toBe('EST');
  });

  it('follows daylight saving time', () => {
    const result = formatDateTime('2026-07-01T23:00:00Z', 'America/Toronto');

    expect(result.timeLabel).toMatch(/^7:00\sPM$/);
    expect(result.timezoneLabel).toBe('EDT');
  });

  it('shows the same moment differently in another timezone', () => {
    const result = formatDateTime('2026-02-16T00:00:00Z', 'America/Vancouver');

    expect(result.dateLabel).toBe('Sun, Feb 15');
    expect(result.timeLabel).toMatch(/^4:00\sPM$/);
    expect(result.timezoneLabel).toBe('PST');
  });
});
