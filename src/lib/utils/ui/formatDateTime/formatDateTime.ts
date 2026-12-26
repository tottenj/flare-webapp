export type EventDateTimeLabels = {
  dateLabel: string;
  timeLabel: string;
  timezoneLabel: string;
};

// Fixed so the server and browser produce the same text.
const LOCALE = 'en-US';

/** Formats a UTC ISO date as it reads on a clock in the event's own timezone. */
export function formatDateTime(isoDate: string, timeZone: string): EventDateTimeLabels {
  const date = new Date(isoDate);

  return {
    dateLabel: date.toLocaleDateString(LOCALE, {
      timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }),
    timeLabel: date.toLocaleTimeString(LOCALE, {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
    }),
    // Short name for that date, such as "EST" in winter and "EDT" in summer.
    timezoneLabel:
      new Intl.DateTimeFormat(LOCALE, { timeZone, timeZoneName: 'short' })
        .formatToParts(date)
        .find((part) => part.type === 'timeZoneName')?.value ?? timeZone,
  };
}
