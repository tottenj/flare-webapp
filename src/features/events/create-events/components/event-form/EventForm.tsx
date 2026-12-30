'use client';

import { Controller, useFormContext } from 'react-hook-form';
import HeroForm from '@/components/forms/hero/form/HeroForm';
import HeroInput from '@/components/inputs/hero/input/HeroInput';
import HeroTextArea from '@/components/inputs/hero/textArea/HeroTextArea';
import type { EventFormInput } from '../../schemas/eventFormSchema';
import AgeRestrictionSelect from '../age-restriction-select/AgeRestrictionSelect';
import EventCategorySelect from '../event-category-select/EventCategorySelect';
import EventScheduleFields from '../event-schedule-fields/EventScheduleFields';

/** Render it inside a FormProvider, which holds the values so the preview can read them too. */
export default function EventForm() {
  const { control } = useFormContext<EventFormInput>();

  return (
    <HeroForm
      validationBehavior="aria"
      className="flex flex-col gap-5"
      onSubmit={(event) => event.preventDefault()}
    >
      <Controller
        name="eventName"
        control={control}
        render={({ field, fieldState }) => (
          <HeroInput
            {...field}
            label="Event name"
            autoComplete="off"
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name="eventDescription"
        control={control}
        render={({ field, fieldState }) => (
          <HeroTextArea
            {...field}
            label="Description"
            rows={6}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name="category"
        control={control}
        render={({ field: { name, value, onChange, onBlur }, fieldState }) => (
          <EventCategorySelect
            name={name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name="ageRestriction"
        control={control}
        render={({ field: { name, value, onChange, onBlur }, fieldState }) => (
          <AgeRestrictionSelect
            name={name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <EventScheduleFields />
    </HeroForm>
  );
}
