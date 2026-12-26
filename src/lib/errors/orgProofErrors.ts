import { AppError } from './AppError';

export const OrgProofErrors = {
  ReuploadRequired: () =>
    new AppError({
      code: 'PROOF_REUPLOAD_REQUIRED',
      clientMessage: 'Upload your proof file again',
      status: 400,
    }),

  InvalidFile: () =>
    new AppError({
      code: 'PROOF_INVALID_FILE',
      clientMessage: 'Upload a JPG, PNG, or PDF under 5 MB',
      status: 400,
    }),

  VerificationFailed: () =>
    new AppError({
      code: 'PROOF_VERIFICATION_FAILED',
      clientMessage: 'We couldn’t verify your proof file. Please try again.',
      status: 502,
    }),
};
