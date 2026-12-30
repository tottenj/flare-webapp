import {
  parseAbsolute,
  parseZonedDateTime,
  toCalendarDateTime,
  toZoned,
} from '@internationalized/date';

/** Moves a date and time to another timezone without changing the clock: 9 PM stays 9 PM. */
export function changeTimeZone(input: string, timeZone: string): string {
  return toZoned(toCalendarDateTime(parseZonedDateTime(input)), timeZone).toString();
}

export function parseZonedToUTC(input: string): { utcDate: Date; timeZone: string } {
  const zdt = parseZonedDateTime(input);
  return {
    utcDate: zdt.toDate(),
    timeZone: zdt.timeZone,
  };
}

export function parseISOToZoned(isoString: string, timeZone: string) {
  return parseAbsolute(isoString, timeZone);
}

export function parseZonedToISO(
  input: string,
  locale: Intl.LocalesArgument = 'en-CA'
): { isoDate: string; timeString: string; timeZone: string } {
  const dt = parseZonedDateTime(input);
  const jsDate = dt.toDate();

  return {
    isoDate: jsDate.toISOString(),
    timeZone: dt.timeZone,
    timeString: jsDate.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: dt.timeZone,
    }),
  };
}
