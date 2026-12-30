export type TimeZoneOption = { value: string; label: string };

// There are over 400 timezones, so the list is only built the first time it's needed.
let allOptions: TimeZoneOption[] | undefined;

/** Every timezone, labelled by city, such as "Toronto (Eastern Time)". */
export function getTimeZoneOptions(selected: string): TimeZoneOption[] {
  allOptions ??= Intl.supportedValuesOf('timeZone').map(toOption).sort(byLabel);

  // Browsers leave out some valid names, such as "UTC" or a city's older spelling.
  return allOptions.some(({ value }) => value === selected)
    ? allOptions
    : [...allOptions, toOption(selected)].sort(byLabel);
}

function toOption(timeZone: string): TimeZoneOption {
  if (timeZone === 'UTC') return { value: timeZone, label: 'UTC' };

  const city = timeZone.split('/').at(-1)?.replaceAll('_', ' ') ?? timeZone;
  const name = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longGeneric' })
    .formatToParts()
    .find(({ type }) => type === 'timeZoneName')?.value;
  return { value: timeZone, label: name ? `${city} (${name})` : city };
}

function byLabel(a: TimeZoneOption, b: TimeZoneOption) {
  return a.label.localeCompare(b.label, 'en');
}
