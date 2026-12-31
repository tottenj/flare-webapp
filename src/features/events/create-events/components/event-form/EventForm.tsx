'use client';

import { Controller, useFormContext } from 'react-hook-form';
import HeroForm from '@/components/forms/hero/form/HeroForm';
import HeroInput from '@/components/inputs/hero/input/HeroInput';
import AgeRestrictionSelect from '@/components/inputs/hero/selects/ageRestrictionSelect/AgeRestrictionSelect';
import EventCategorySelect from '@/components/inputs/hero/selects/eventCategorySelect/EventCategorySelect';
import TagSelect from '@/components/inputs/hero/selects/tagSelect/TagSelect';
import HeroTextArea from '@/components/inputs/hero/textArea/HeroTextArea';
import ImageCropper from '@/components/inputs/imageCropper/ImageCropper';
import PlaceSearch from '@/components/inputs/placeSearch/PlaceSearch';
import { MAX_EVENT_TAGS } from '@/features/events/schemas/eventBaseSchema';
import type { EventFormInput } from '../../schemas/eventFormSchema';
import EventPriceFields from '../event-price-fields/EventPriceFields';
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
      <EventPriceFields />
      <Controller
        name="ticketLink"
        control={control}
        render={({ field, fieldState }) => (
          <HeroInput
            {...field}
            value={field.value ?? ''}
            type="url"
            label="Ticket link (optional)"
            description="Where people can buy tickets or register."
            placeholder="https://"
            autoComplete="off"
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <EventScheduleFields />

      <Controller
        name="location"
        control={control}
        render={({ field, fieldState }) => (
          <PlaceSearch
            variant="primary"
            label="Location (optional)"
            required={false}
            description="Where the event takes place."
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
            value={field.value}
            onChange={field.onChange}
            onClear={() => field.onChange(null)}
          />
        )}
      />
      <Controller
        name="tags"
        control={control}
        render={({ field: { value, onChange, onBlur }, fieldState }) => (
          <TagSelect
            label="Tags (optional)"
            description={`Up to ${MAX_EVENT_TAGS} tags to help people find your event.`}
            allowsCustomValue
            maxValues={MAX_EVENT_TAGS}
            values={value ?? []}
            onChange={onChange}
            onBlur={onBlur}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name="image"
        control={control}
        render={({ field: { value, onChange }, fieldState }) => (
          <ImageCropper
            label="Poster (optional)"
            description="JPEG, PNG or WebP. You can crop it to fit after choosing it."
            aspect={2 / 3}
            value={value}
            onChange={onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
    </HeroForm>
  );
}
