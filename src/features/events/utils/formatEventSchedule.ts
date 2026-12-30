import { formatDateTime } from '@/lib/utils/ui/formatDateTime/formatDateTime';

const LOCALE = 'en-US';
const DAY_IN_MS = 24 * 60 * 60 * 1000;

export type EventSchedule = ReturnType<typeof formatEventSchedule>;

/** Formats an event's start and end as they read in the event's own timezone. */
export function formatEventSchedule(startsAt: string, endsAt: string | null, timeZone: string) {
  const startDate = new Date(startsAt);
  const start = formatDateTime(startsAt, timeZone);
  const end = endsAt ? formatDateTime(endsAt, timeZone) : null;

  // A party ending at 2 AM doesn't need its end date, but a weekend festival does.
  const isMultiDay = endsAt != null && Date.parse(endsAt) - startDate.getTime() >= DAY_IN_MS;
  const endLabel = end && (isMultiDay ? `${end.dateLabel}, ${end.timeLabel}` : end.timeLabel);

  return {
    monthLabel: startDate.toLocaleDateString(LOCALE, { timeZone, month: 'short' }),
    dayLabel: startDate.toLocaleDateString(LOCALE, { timeZone, day: 'numeric' }),
    dateLabel: startDate.toLocaleDateString(LOCALE, {
      timeZone,
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    }),
    timeLabel: `${[start.timeLabel, endLabel].filter(Boolean).join(' – ')} ${start.timezoneLabel}`,
  };
}
