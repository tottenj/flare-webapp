'use client';
import { useEffect, useRef, useState } from 'react';
import OrganizationFormPresentational from './OrganizationFormPresentational';
import submitOrgSignup from '../actions/submitOrgSignup';
import { useStateMachine } from 'little-state-machine';
import { clearDraft, saveDraft } from '../schemas/orgCreateStateMachine';
import { useForm } from 'react-hook-form';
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
import { useRouter } from 'next/navigation';

// Failures after which the uploaded proof still exists and is still usable.
const UPLOAD_SURVIVES_ERROR = new Set(['ACTION_REQUEST_FAILED', 'PROOF_VERIFICATION_FAILED']);

export default function OrganizationFormContainer() {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  // The last proof upload and the File it came from, so a retry after a lost
  // response reuses it instead of uploading (and orphaning) another copy.
  const uploadedProof = useRef<{ file: File; metadata: ImageMetadata } | null>(null);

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
    onSuccess: (orgId) => {
      setSubmitted(true);
      actions.clearDraft();
      router.replace(`/dashboard/organizations/${orgId}`);
    },
    onError: ({ code, fieldErrors }) => {
      if (!UPLOAD_SURVIVES_ERROR.has(code)) uploadedProof.current = null;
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

  async function uploadProof(file: File) {
    if (uploadedProof.current?.file === file) return uploadedProof.current.metadata;
    const metadata = await basicFileUpload(file, 'org/proofs');
    uploadedProof.current = { file, metadata };
    return metadata;
  }

  async function confirmSubmit(values: orgCreateValues) {
    if (submitted) return;
    let imageMetaData: ImageMetadata | undefined;
    if (values.socialProofFile instanceof File) {
      try {
        imageMetaData = await uploadProof(values.socialProofFile);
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
    <OrganizationFormPresentational
      methods={methods}
      step={step}
      onNext={next}
      onBack={() => setStep((prev) => prev - 1)}
      onSubmit={handleSubmit(confirmSubmit, (formErrors) =>
        goToFirstError(Object.keys(formErrors))
      )}
      isSubmitting={isSubmitting || pending || submitted}
      submitError={showSubmitError ? error.message : undefined}
    />
  );
}
