'use client';

import { FieldError, NumberField } from '@heroui/react';
import type { ComponentProps, ReactNode } from 'react';

import HeroDescription from '../description/HeroDescription';
import Label from '../label/Label';

export type HeroNumberFieldProps = Omit<
  ComponentProps<typeof NumberField>,
  'children' | 'value' | 'defaultValue' | 'onChange'
> & {
  label: string;
  value?: number | null;
  onChange: (value: number | undefined) => void;
  placeholder?: string;
  description?: ReactNode;
  errorMessage?: string;
};

/** A labelled field for a number. It reports and formats the number when the user leaves it. */
export default function HeroNumberField({
  label,
  value,
  onChange,
  placeholder,
  description,
  errorMessage,
  ...props
}: HeroNumberFieldProps) {
  return (
    <NumberField
      fullWidth
      {...props}
      // NumberField uses NaN for an empty field.
      value={value ?? NaN}
      onChange={(next) => onChange(next == null || Number.isNaN(next) ? undefined : next)}
    >
      <Label>{label}</Label>
      <NumberField.Group className="rounded-md">
        <NumberField.Input placeholder={placeholder} />
      </NumberField.Group>
      {description != null && <HeroDescription>{description}</HeroDescription>}
      <FieldError>{errorMessage}</FieldError>
    </NumberField>
  );
}
