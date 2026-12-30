'use client';

import { FieldError, ListBox } from '@heroui/react';
import HeroUISelect from '@/components/ui/HeroUISelect/HeroUISelect';
import Label from '../label/Label';

export type HeroSelectProps<Value extends string> = {
  label: string;
  placeholder: string;
  options: readonly { value: Value; label: string }[];
  value?: Value | null;
  onChange: (value: Value) => void;
  onBlur?: () => void;
  name?: string;
  isInvalid?: boolean;
  errorMessage?: string;
};

/** A labelled field for choosing one of a fixed list of options. */
export default function HeroSelect<Value extends string>({
  label,
  placeholder,
  options,
  value = null,
  onChange,
  onBlur,
  name,
  isInvalid,
  errorMessage,
}: HeroSelectProps<Value>) {
  return (
    <HeroUISelect
      name={name}
      fullWidth
      placeholder={placeholder}
      value={value}
      isInvalid={isInvalid}
      onBlur={onBlur}
      onChange={(key) => {
        const option = options.find((candidate) => candidate.value === key);
        if (option) onChange(option.value);
      }}
    >
      <Label>{label}</Label>
      <HeroUISelect.Trigger className="rounded-md">
        <HeroUISelect.Value />
        <HeroUISelect.Indicator />
      </HeroUISelect.Trigger>
      <FieldError>{errorMessage}</FieldError>
      <HeroUISelect.Popover>
        <ListBox>
          {options.map((option) => (
            <ListBox.Item key={option.value} id={option.value} textValue={option.label}>
              {option.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </HeroUISelect.Popover>
    </HeroUISelect>
  );
}
