// src/lib/errors/authErrors.ts
import { AppError } from './AppError';

export const StorageErrors = {
  MissingPath: () =>
    new AppError({
      code: 'STORAGE_MISSING_PATH',
      clientMessage: 'No File Exists',
      status: 400,
    }),

  InvalidPath: () =>
    new AppError({
      code: 'STORAGE_INVALID_PATH',
      clientMessage: 'No File Exists',
      status: 400,
    }),

  ForbiddenPath: () =>
    new AppError({
      code: 'STORAGE_PATH_FORBIDDEN',
      clientMessage: 'Unable to delete at this path',
      status: 403,
    }),

  NotFound: () =>
    new AppError({
      code: 'STORAGE_NOT_FOUND',
      clientMessage: 'No File Exists',
      status: 404,
    }),

  Timeout: () =>
    new AppError({
      code: 'STORAGE_TIMEOUT',
      clientMessage: 'Timed out trying to access storage',
      status: 400,
    }),

  Unauthorized: () =>
    new AppError({
      code: 'STORAGE_UNAUTHORIZED',
      clientMessage: 'Must have higher authentication',
      status: 401,
    }),

  UnsupportedMediaType: () =>
    new AppError({
      code: 'UNSUPPORTED_MEDIA_TYPE',
      clientMessage: 'Unsupported media type',
      status: 415,
    }),

  UnknownError: () =>
    new AppError({
      code: 'STORAGE_UNKNOWN_ERROR',
      clientMessage: 'Error fetching file please try again later',
      status: 400,
    }),
};
