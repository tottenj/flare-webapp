'use client';

import { ComboBox, EmptyState, FieldError, Input, ListBox, Tag, TagGroup } from '@heroui/react';
import type { KeyboardEvent, ReactNode } from 'react';

import HeroDescription from '../description/HeroDescription';
import Label from '../label/Label';

export type HeroMultiComboBoxProps = {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  /** What to suggest for the typed text. Chosen values are left out. */
  options: string[];
  inputValue: string;
  onInputChange: (text: string) => void;
  /** Lets people add what they typed, not only what is suggested. */
  allowsCustomValue?: boolean;
  /** Cleans up typed text before it is compared or added. */
  normalizeValue?: (text: string) => string;
  maxValues?: number;
  placeholder?: string;
  emptyMessage?: string;
  description?: ReactNode;
  onBlur?: () => void;
  variant?: 'primary' | 'secondary';
  isInvalid?: boolean;
  errorMessage?: string;
};

/** A search field for choosing several values. Chosen ones show below it, each with a remove button. */
export default function HeroMultiComboBox({
  label,
  values,
  onChange,
  options,
  inputValue,
  onInputChange,
  allowsCustomValue = false,
  normalizeValue = (text) => text.trim(),
  maxValues = Infinity,
  placeholder,
  emptyMessage = 'No matches found',
  description,
  onBlur,
  variant,
  isInvalid,
  errorMessage,
}: HeroMultiComboBoxProps) {
  const isFull = values.length >= maxValues;
  const typed = normalizeValue(inputValue);

  const items = options
    .filter(
      (option) => !values.includes(option) && option.toLowerCase().includes(typed.toLowerCase())
    )
    .map((option) => ({ id: option, label: option }));
  if (allowsCustomValue && typed && !values.includes(typed) && !options.includes(typed)) {
    items.push({ id: typed, label: `Add “${typed}”` });
  }

  const add = (value: string) => {
    if (!isFull && !values.includes(value)) onChange([...values, value]);
    onInputChange('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!allowsCustomValue || !typed || event.nativeEvent.isComposing) return;
    // When an option is highlighted, Enter chooses it instead.
    const hasHighlight = event.currentTarget.hasAttribute('aria-activedescendant');
    if (event.key === ',' || (event.key === 'Enter' && !hasHighlight)) {
      event.preventDefault();
      add(typed);
    }
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <ComboBox
        fullWidth
        allowsEmptyCollection={!isFull}
        variant={variant}
        isInvalid={isInvalid}
        isReadOnly={isFull}
        // Having nothing left to offer closes the list.
        items={isFull ? [] : items}
        // Chosen values move below the field, so the field itself never holds one.
        value={null}
        inputValue={inputValue}
        onInputChange={onInputChange}
        onChange={(key) => {
          if (typeof key === 'string') add(key);
        }}
        onBlur={() => {
          // Keeps text that was typed but not yet added.
          if (allowsCustomValue && typed) add(typed);
          onBlur?.();
        }}
      >
        <Label>{label}</Label>
        <ComboBox.InputGroup>
          <Input className="rounded-md" placeholder={placeholder} onKeyDown={handleKeyDown} />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        {description != null && <HeroDescription>{description}</HeroDescription>}
        <FieldError>{errorMessage}</FieldError>
        <ComboBox.Popover>
          <ListBox<(typeof items)[number]>
            renderEmptyState={() => <EmptyState>{emptyMessage}</EmptyState>}
          >
            {(item) => (
              <ListBox.Item id={item.id} textValue={item.label}>
                {item.label}
              </ListBox.Item>
            )}
          </ListBox>
        </ComboBox.Popover>
      </ComboBox>
      {values.length > 0 && (
        <TagGroup
          aria-label={`${label}: selected`}
          onRemove={(keys) => onChange(values.filter((value) => !keys.has(value)))}
        >
          <TagGroup.List>
            {values.map((value) => (
              <Tag key={value} id={value} textValue={value} className="max-w-full">
                <span className="truncate">{value}</span>
              </Tag>
            ))}
          </TagGroup.List>
        </TagGroup>
      )}
    </div>
  );
}
