'use client';

import { ComboBox, Description, EmptyState, Input, ListBox } from '@heroui/react';
import { useMemo } from 'react';
import { getTimeZoneOptions } from '@/lib/utils/dateTime/getTimeZoneOptions';
import Label from '../label/Label';

type TimeZoneSelectProps = {
  /** An IANA name, such as "America/Toronto". */
  value: string;
  onChange: (timeZone: string) => void;
  description?: string;
};

/** Searches every timezone by city or name. One is always chosen. */
export default function TimeZoneSelect({ value, onChange, description }: TimeZoneSelectProps) {
  const options = useMemo(() => getTimeZoneOptions(value), [value]);

  return (
    <ComboBox
      fullWidth
      allowsEmptyCollection
      value={value}
      onChange={(key) => {
        // Emptying the search text isn't a choice. The text returns when the field is left.
        if (typeof key === 'string') onChange(key);
      }}
    >
      <Label>Time zone</Label>
      <ComboBox.InputGroup>
        <Input className="rounded-md" onFocus={(event) => event.currentTarget.select()} />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      {description && <Description>{description}</Description>}
      <ComboBox.Popover>
        <ListBox renderEmptyState={() => <EmptyState>No time zones found</EmptyState>}>
          {options.map((option) => (
            <ListBox.Item key={option.value} id={option.value} textValue={option.label}>
              {option.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </ComboBox.Popover>
    </ComboBox>
  );
}
