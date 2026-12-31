'use client';

import { Controller, useFormContext, useWatch } from 'react-hook-form';
import PriceTypeSelect from '@/components/inputs/hero/selects/priceTypeSelect/PriceTypeSelect';
import type { EventFormInput } from '../../schemas/eventFormSchema';
import PriceInput from '../price-input/PriceInput';

/** The price type, and the amounts it needs. Render it inside the event form's FormProvider. */
export default function EventPriceFields() {
  const { control, clearErrors, getValues, trigger } = useFormContext<EventFormInput>();
  const priceType = useWatch({ control, name: 'priceType' });
  const isRange = priceType === 'RANGE';

  return (
    <>
      <Controller
        name="priceType"
        control={control}
        render={({ field: { name, value, onChange, onBlur }, fieldState }) => (
          <PriceTypeSelect
            name={name}
            value={value}
            onChange={(next) => {
              onChange(next);
              // Errors about the last type's amounts may not apply to this one.
              clearErrors(['minPrice', 'maxPrice']);
            }}
            onBlur={onBlur}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      {(priceType === 'FIXED' || isRange) && (
        <div className="flex items-start gap-4">
          {/* A fixed price is saved as the minimum. */}
          <Controller
            name="minPrice"
            control={control}
            render={({ field: { name, value, onChange, onBlur }, fieldState }) => (
              <PriceInput
                label={isRange ? 'Minimum' : 'Price'}
                name={name}
                value={value}
                onChange={(next) => {
                  onChange(next);
                  // Changing the minimum can make the maximum valid or invalid.
                  if (isRange && getValues('maxPrice') != null) void trigger('maxPrice');
                }}
                onBlur={onBlur}
                isInvalid={fieldState.invalid}
                errorMessage={fieldState.error?.message}
              />
            )}
          />
          {isRange && (
            <Controller
              name="maxPrice"
              control={control}
              render={({ field: { name, value, onChange, onBlur }, fieldState }) => (
                <PriceInput
                  label="Maximum"
                  name={name}
                  value={value}
                  onChange={onChange}
                  onBlur={onBlur}
                  isInvalid={fieldState.invalid}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />
          )}
        </div>
      )}
    </>
  );
}
