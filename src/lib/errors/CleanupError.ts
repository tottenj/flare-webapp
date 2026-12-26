export class RequiresCleanupError extends Error {
  readonly firebaseUid: string;

  constructor(message: string, firebaseUid: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'RequiresCleanupError';
    this.firebaseUid = firebaseUid;
  }
}

// A file was uploaded to Storage before the request failed. The caller should
// delete `storagePath`, then report `cause` to the user.
export class RequiresStorageCleanupError extends Error {
  readonly storagePath: string;
  declare readonly cause: unknown;

  constructor(message: string, storagePath: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'RequiresStorageCleanupError';
    this.storagePath = storagePath;
  }
}
