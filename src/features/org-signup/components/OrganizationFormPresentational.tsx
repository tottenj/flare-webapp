'use client';
import type { FormEventHandler } from 'react';
import { Controller, FormProvider, type UseFormReturn } from 'react-hook-form';
import HeroButton from '@/components/buttons/heroButton/HeroButton';
import HeroFieldset from '@/components/forms/hero/fieldset/HeroFieldset';
import HeroForm from '@/components/forms/hero/form/HeroForm';
import HeroInput from '@/components/inputs/hero/input/HeroInput';
import HeroTextArea from '@/components/inputs/hero/textArea/HeroTextArea';
import PlaceSearch from '@/components/inputs/placeSearch/PlaceSearch';
import HeroCard from '@/components/ui/HeroCard/HeroCard';
import HeroProgressBar from '@/components/ui/HeroProgressBar/HeroProgressBar';
import SocialProof from './SocialProof';
import { steps, type orgCreateInput, type orgCreateValues } from '../schemas/orgCreateSchema';

export type OrganizationFormPresentationalProps = {
  // Field values and errors (client and server) live here.
  methods: UseFormReturn<orgCreateInput, unknown, orgCreateValues>;
  // Index into `steps`.
  step: number;
  onNext: () => void;
  onBack: () => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  isSubmitting: boolean;
  // Form-level message, for errors that don't belong to a single field.
  submitError?: string;
};

export default function OrganizationFormPresentational({
  methods,
  step,
  onNext,
  onBack,
  onSubmit,
  isSubmitting,
  submitError,
}: OrganizationFormPresentationalProps) {
  const { control } = methods;
  const isLastStep = step === steps.length - 1;

  return (
    <HeroCard className="w-full border-2 p-8">
      <FormProvider {...methods}>
        <HeroForm validationBehavior="aria" className="flex flex-col gap-8" onSubmit={onSubmit}>
          {submitError && (
            <p role="alert" className="text-danger text-sm">
              {submitError}
            </p>
          )}
          <div className="flex flex-col gap-2">
            <div className="flex items-end gap-2">
              <h2 className="font-heading font-bold">{steps[step].title}</h2>
              <p className="text-muted text-sm">
                Step {step + 1} of {steps.length}
              </p>
            </div>
            <HeroProgressBar value={step + 1} maxValue={steps.length} />
          </div>
          {step === 0 && (
            <HeroFieldset className="w-full">
              <HeroFieldset.Group className="flex flex-col gap-2">
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState }) => (
                    <HeroInput
                      {...field}
                      label="Organization Name"
                      variant="secondary"
                      isInvalid={fieldState.invalid}
                      errorMessage={fieldState.error?.message}
                    />
                  )}
                />
                <Controller
                  name="location"
                  control={control}
                  render={({ field, fieldState }) => (
                    <PlaceSearch
                      required={false}
                      description="Home location of your organization"
                      isInvalid={fieldState.invalid}
                      errorMessage={fieldState.error?.message}
                      value={field.value ?? null}
                      onChange={field.onChange}
                      onClear={() => field.onChange(undefined)}
                    />
                  )}
                />
                <Controller
                  name="description"
                  control={control}
                  render={({ field, fieldState }) => (
                    <HeroTextArea
                      {...field}
                      value={field.value}
                      label="Tell us about your organization"
                      description="Provide a brief description of your organization."
                      variant="secondary"
                      isInvalid={fieldState.invalid}
                      errorMessage={fieldState.error?.message}
                    />
                  )}
                />
              </HeroFieldset.Group>
            </HeroFieldset>
          )}
          {step === 1 && (
            <HeroFieldset>
              <HeroFieldset.Group className="flex flex-col gap-2">
                <Controller
                  name="email"
                  control={control}
                  render={({ field, fieldState }) => (
                    <HeroInput
                      {...field}
                      value={field.value}
                      type="email"
                      label="Organization Email"
                      variant="secondary"
                      isInvalid={fieldState.invalid}
                      errorMessage={fieldState.error?.message}
                    />
                  )}
                />
                <Controller
                  name="phone"
                  control={control}
                  render={({ field, fieldState }) => (
                    <HeroInput
                      {...field}
                      value={field.value}
                      type="tel"
                      label="Organization Phone"
                      variant="secondary"
                      isInvalid={fieldState.invalid}
                      errorMessage={fieldState.error?.message}
                    />
                  )}
                />
                <Controller
                  name="website"
                  control={control}
                  render={({ field, fieldState }) => (
                    <HeroInput
                      {...field}
                      value={field.value ?? ''}
                      type="url"
                      label="Organization Website"
                      variant="secondary"
                      isInvalid={fieldState.invalid}
                      errorMessage={fieldState.error?.message}
                      required={false}
                    />
                  )}
                />
              </HeroFieldset.Group>
            </HeroFieldset>
          )}

          {/* Hidden rather than unmounted so the chosen File survives Back/Next. */}
          <div hidden={step !== 2}>
            <HeroFieldset>
              <HeroFieldset.Group className="flex flex-col gap-2">
                <SocialProof />
              </HeroFieldset.Group>
            </HeroFieldset>
          </div>

          <HeroFieldset.Actions>
            {step !== 0 && (
              <HeroButton type="button" variant="secondary" onPress={onBack}>
                Back
              </HeroButton>
            )}
            {!isLastStep && (
              <HeroButton type="button" onPress={onNext}>
                Next
              </HeroButton>
            )}
            {isLastStep && (
              <HeroButton isDisabled={isSubmitting} type="submit">
                Submit
              </HeroButton>
            )}
          </HeroFieldset.Actions>
        </HeroForm>
      </FormProvider>
    </HeroCard>
  );
}
