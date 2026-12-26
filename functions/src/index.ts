
export * from './auth/createSession';
export * from './auth/verifyIdToken';
export * from './auth/deleteUser'
export * from './auth/verifySession'
export * from './storage/deleteByStoragePath'
export * from './storage/getDownloadUrl'
export * from './storage/getMetadataByStoragePath'

// Test helpers that wipe and reseed auth and storage. They only exist in the
// emulator, so they are never deployed.
if (process.env.FUNCTIONS_EMULATOR === 'true') {
  Object.assign(exports, require('./test/seedAuthEmulator'));
}
