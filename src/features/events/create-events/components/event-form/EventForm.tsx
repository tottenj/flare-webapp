'use client';

import { Controller, useFormContext } from 'react-hook-form';
import HeroForm from '@/components/forms/hero/form/HeroForm';
import HeroInput from '@/components/inputs/hero/input/HeroInput';
import HeroTextArea from '@/components/inputs/hero/textArea/HeroTextArea';
import type { EventFormInput } from '../../schemas/eventFormSchema';

/** Render it inside a FormProvider, which holds the values so the preview can read them too. */
export default function EventForm() {
  const { control } = useFormContext<EventFormInput>();

  return (
    <HeroForm
      validationBehavior="aria"
      className="flex flex-col gap-5"
      // Stops Enter from reloading the page. TODO: save the event here.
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
    </HeroForm>
  );
}
