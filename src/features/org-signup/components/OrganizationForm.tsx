'use client';
import { useEffect, useState } from 'react';
import HeroButton from '@/components/buttons/heroButton/HeroButton';
import HeroFieldset from '@/components/forms/hero/fieldset/HeroFieldset';
import HeroForm from '@/components/forms/hero/form/HeroForm';
import HeroInput from '@/components/inputs/hero/input/HeroInput';
import PlaceSearch from '@/components/inputs/placeSearch/PlaceSearch';
import HeroCard from '@/components/ui/HeroCard/HeroCard';
import HeroTextArea from '@/components/inputs/hero/textArea/HeroTextArea';
import HeroProgressBar from '@/components/ui/HeroProgressBar/HeroProgressBar';
import SocialProof from './SocialProof';
import submitOrgSignup from '../actions/submitOrgSignup';
import { useStateMachine } from 'little-state-machine';
import { clearDraft, emptyDraft, saveDraft } from '../schemas/orgCreateStateMachine';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import {
  firstStepWith,
  isOrgCreateField,
  orgCreateInput,
  orgCreateSchema,
  orgCreateValues,
  steps,
} from '../schemas/orgCreateSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFormAction } from '@/lib/hooks/useFormAction';
import type { ImageMetadata } from '@/lib/schemas/proof/ImageMetadata';
import { basicFileUpload } from '@/lib/utils/other/basicFileUpload';
import { ClientError } from '@/lib/errors/clientErrors/ClientError';
import { ClientErrors } from '@/lib/errors/clientErrors/ClientErrors';

export default function OrganizationForm() {
  const [step, setStep] = useState(0);
  const [formKey, setFormKey] = useState(0);
  const isLastStep = step === steps.length - 1;

  const titles: Record<number, string> = {
    0: 'Organization Details',
    1: 'Contact Information',
    2: 'Social Proof',
  };
  const title = titles[step];

  const { actions, state } = useStateMachine({
    actions: {
      saveDraft,
      clearDraft,
    },
  });

  const methods = useForm<orgCreateInput, unknown, orgCreateValues>({
    resolver: zodResolver(orgCreateSchema),
    defaultValues: state.orgSignUpDraft,
    mode: 'onTouched',
  });

  const hasInlineError = (name: string, messages: string[]) =>
    isOrgCreateField(name) && Boolean(messages[0]);

  const {
    handleSubmit,
    trigger,
    setError,
    subscribe,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    const unsubscribe = subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        actions.saveDraft(
          { ...values, website: values.website, socialProofFile: undefined },
          { skipRender: true }
        );
      },
    });

    return unsubscribe;
  }, [subscribe, actions]);

  const goToFirstError = (names: string[]) => {
    const index = firstStepWith(names);
    if (index !== -1) setStep(index);
  };

  const { action, pending, error } = useFormAction(submitOrgSignup, {
    onSuccess: () => {
      actions.clearDraft();
      reset(emptyDraft);
      setStep(0);
      setFormKey((k) => k + 1); // remount uncontrolled inputs (e.g. file input)
    },
    onError: ({ fieldErrors }) => {
      const fieldsWithErrors: string[] = [];
      for (const [name, messages] of Object.entries(fieldErrors ?? {})) {
        if (!isOrgCreateField(name) || !messages[0]) continue;
        setError(name, { type: 'server', message: messages[0] });
        fieldsWithErrors.push(name);
      }
      goToFirstError(fieldsWithErrors);
    },
  });

  const showSubmitError =
    error &&
    !Object.entries(error.fieldErrors ?? {}).some(([name, messages]) =>
      hasInlineError(name, messages)
    );

  const next = async () => {
    const isValid = await trigger(steps[step].fields, {
      shouldFocus: true,
    });

    if (isValid) {
      setStep((prev) => prev + 1);
    }
  };

  async function confirmSubmit(values: orgCreateValues) {
    let imageMetaData: ImageMetadata | undefined;
    if (values.socialProofFile instanceof File) {
      try {
        imageMetaData = await basicFileUpload(values.socialProofFile, 'org/proofs');
      } catch (error) {
        setError('socialProofFile', {
          type: 'upload',
          message:
            error instanceof ClientError ? error.message : ClientErrors.UploadFailed().message,
        });
        goToFirstError(['socialProofFile']);
        return;
      }
    } else if (values.socialProofFile) {
      imageMetaData = values.socialProofFile;
    }

    return action({ ...values, socialProofFile: imageMetaData });
  }

  return (
    <HeroCard className="w-full border-2 p-8">
      <FormProvider {...methods}>
        <HeroForm
          key={formKey}
          validationBehavior="aria"
          className="flex flex-col gap-8"
          onSubmit={handleSubmit(
            (values) => confirmSubmit(values),
            (formErrors) => goToFirstError(Object.keys(formErrors))
          )}
        >
          {showSubmitError && (
            <p role="alert" className="text-danger text-sm">
              {error.message}
            </p>
          )}
          <div className="flex flex-col gap-2">
            <div className="flex items-end gap-2">
              <h2 className="font-heading font-bold">{title}</h2>
              <p className="text-muted text-sm">Step {step + 1} of 3</p>
            </div>
            <HeroProgressBar value={step + 1} maxValue={3} />
          </div>
          {step === 0 && (
            <HeroFieldset className="w-full">
              <HeroFieldset.Group className="flex flex-col gap-2">
                <Controller
                  name="name"
                  control={methods.control}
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
                  control={methods.control}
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
                  control={methods.control}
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
                  control={methods.control}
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
                  control={methods.control}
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
                  control={methods.control}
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

          <div hidden={step !== 2}>
            <HeroFieldset>
              <HeroFieldset.Group className="flex flex-col gap-2">
                <SocialProof />
              </HeroFieldset.Group>
            </HeroFieldset>
          </div>

          <HeroFieldset.Actions>
            {step !== 0 && (
              <HeroButton
                type="button"
                variant="secondary"
                onPress={() => setStep((prev) => prev - 1)}
              >
                Back
              </HeroButton>
            )}
            {!isLastStep && step !== 2 && (
              <HeroButton type="button" onPress={next}>
                Next
              </HeroButton>
            )}
            {isLastStep && (
              <HeroButton isDisabled={isSubmitting || pending} type="submit">
                Submit
              </HeroButton>
            )}
          </HeroFieldset.Actions>
        </HeroForm>
      </FormProvider>
    </HeroCard>
  );
}
