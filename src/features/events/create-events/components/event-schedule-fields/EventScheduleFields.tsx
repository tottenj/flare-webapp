'use client';

import { now, parseZonedDateTime } from '@internationalized/date';
import { useMemo, useState } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import HeroDateTimePicker from '@/components/inputs/hero/dateTimePicker/HeroDateTimePicker';
import TimeZoneSelect from '@/components/inputs/hero/timeZoneSelect/TimeZoneSelect';
import { useLocalTimeZone } from '@/lib/hooks/useLocalTimeZone';
import { changeTimeZone } from '@/lib/utils/dateTime/dateTimeHelpers';
import type { EventFormInput } from '../../schemas/eventFormSchema';

/** When the event starts and, optionally, ends. Render it inside the event form's FormProvider. */
export default function EventScheduleFields() {
  const { control, getValues, setValue, trigger } = useFormContext<EventFormInput>();
  const startDateTime = useWatch({ control, name: 'startDateTime' });
  const start = useMemo(
    () => (startDateTime ? parseZonedDateTime(startDateTime) : null),
    [startDateTime]
  );

  // The timezone is saved inside the start and end, so this only matters while they're empty.
  const [chosenTimeZone, setChosenTimeZone] = useState<string | null>(null);
  const localTimeZone = useLocalTimeZone();
  // TODO: suggest the venue's timezone once the form has a location.
  const timeZone = start?.timeZone ?? chosenTimeZone ?? localTimeZone;

  const suggestedStart = useMemo(
    () => now(timeZone).set({ hour: 19, minute: 0, second: 0, millisecond: 0 }),
    [timeZone]
  );
  const suggestedEnd = useMemo(
    () => (start ?? suggestedStart).add({ hours: 3 }),
    [start, suggestedStart]
  );

  const handleTimeZoneChange = (next: string) => {
    setChosenTimeZone(next);
    for (const name of ['startDateTime', 'endDateTime'] as const) {
      const value = getValues(name);
      if (value) setValue(name, changeTimeZone(value, next), { shouldDirty: true });
    }
  };

  return (
    <>
      <Controller
        name="startDateTime"
        control={control}
        render={({ field: { name, value, onChange, onBlur }, fieldState }) => (
          <HeroDateTimePicker
            label="Starts"
            name={name}
            value={value}
            placeholderValue={suggestedStart}
            onChange={(next) => {
              // Clearing the start shouldn't lose its timezone.
              setChosenTimeZone(timeZone);
              onChange(next);
              // Moving the start can make the end valid or invalid.
              if (getValues('endDateTime')) void trigger('endDateTime');
            }}
            onBlur={onBlur}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name="endDateTime"
        control={control}
        render={({ field: { name, value, onChange, onBlur }, fieldState }) => (
          <HeroDateTimePicker
            label="Ends (optional)"
            name={name}
            value={value}
            placeholderValue={suggestedEnd}
            clearLabel="Remove end"
            onChange={onChange}
            onBlur={onBlur}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <TimeZoneSelect
        value={timeZone}
        onChange={handleTimeZoneChange}
        description="Use the time zone where the event takes place."
      />
    </>
  );
}
