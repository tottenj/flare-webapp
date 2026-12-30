'use client';

import { Calendar, CloseButton, DateField, DatePicker, FieldError } from '@heroui/react';
import { parseZonedDateTime, type ZonedDateTime } from '@internationalized/date';
import { useMemo, useRef } from 'react';
import Label from '../label/Label';

export type HeroDateTimePickerProps = {
  label: string;
  value?: string | null;
  onChange: (value: string | null) => void;
  placeholderValue: ZonedDateTime;
  clearLabel?: string;
  onBlur?: () => void;
  name?: string;
  isInvalid?: boolean;
  errorMessage?: string;
};

/** A labelled field for a date and time. The date can be typed or picked from a calendar. */
export default function HeroDateTimePicker({
  label,
  value,
  onChange,
  placeholderValue,
  clearLabel,
  onBlur,
  name,
  isInvalid,
  errorMessage,
}: HeroDateTimePickerProps) {
  const dateTime = useMemo(() => (value ? parseZonedDateTime(value) : null), [value]);
  const isCalendarOpen = useRef(false);
  const groupRef = useRef<HTMLDivElement>(null);

  return (
    <DatePicker<ZonedDateTime>
      className="w-full"
      name={name}
      granularity="minute"
      value={dateTime}
      placeholderValue={placeholderValue}
      isInvalid={isInvalid}
      hideTimeZone
      onOpenChange={(isOpen) => {
        isCalendarOpen.current = isOpen;
      }}
      onBlur={() => {
        if (!isCalendarOpen.current) onBlur?.();
      }}
      onChange={(next) => onChange(next ? next.toString() : null)}
    >
      <Label>{label}</Label>
      <DateField.Group ref={groupRef} fullWidth className="rounded-md">
        <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
        <DateField.Suffix className="gap-1">
          {clearLabel && dateTime && (
            <CloseButton
              slot={null}
              aria-label={clearLabel}
              onPress={() => {
                onChange(null);
                groupRef.current?.querySelector<HTMLElement>('[role="spinbutton"]')?.focus();
              }}
            />
          )}
          <DatePicker.Trigger>
            <DatePicker.TriggerIndicator />
          </DatePicker.Trigger>
        </DateField.Suffix>
      </DateField.Group>
      <FieldError>{errorMessage}</FieldError>
      <DatePicker.Popover>
        <Calendar aria-label={`${label} date`}>
          <Calendar.Header>
            <Calendar.YearPickerTrigger>
              <Calendar.YearPickerTriggerHeading />
              <Calendar.YearPickerTriggerIndicator />
            </Calendar.YearPickerTrigger>
            <Calendar.NavButton slot="previous" />
            <Calendar.NavButton slot="next" />
          </Calendar.Header>
          <Calendar.Grid>
            <Calendar.GridHeader>
              {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
            </Calendar.GridHeader>
            <Calendar.GridBody>{(date) => <Calendar.Cell date={date} />}</Calendar.GridBody>
          </Calendar.Grid>
          <Calendar.YearPickerGrid>
            <Calendar.YearPickerGridBody>
              {({ year }) => <Calendar.YearPickerCell year={year} />}
            </Calendar.YearPickerGridBody>
          </Calendar.YearPickerGrid>
        </Calendar>
      </DatePicker.Popover>
    </DatePicker>
  );
}
