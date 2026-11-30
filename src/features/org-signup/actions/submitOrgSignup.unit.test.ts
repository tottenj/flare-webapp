import { expect, it, describe, beforeEach } from '@jest/globals';
import submitOrgSignup from './submitOrgSignup';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import ImageService from '@/lib/services/imageService/ImageService';
import type { orgCreateSubmitInput } from '../schemas/orgCreateSchema';
import { StorageErrors } from '@/lib/errors/StorageError';
import { orgProfileDal } from '@/lib/dal/orgProfileDal/OrgProfileDal';

jest.mock('../../../../prisma/prismaClient', () => ({
  prisma: { $transaction: jest.fn(async (fn: (tx: object) => unknown) => fn({})) },
}));

jest.mock('@/lib/dal/locationDal/LocationDal', () => ({
  __esModule: true,
  locationDal: { create: jest.fn(async () => ({ id: 'location-1' })) },
}));

jest.mock('@/lib/dal/orgProfileDal/OrgProfileDal', () => ({
  __esModule: true,
  orgProfileDal: { create: jest.fn() },
}));

jest.mock('@/lib/dal/orgSocialDal/OrgSocialDal', () => ({
  __esModule: true,
  orgSocialDal: { create: jest.fn() },
}));

jest.mock('@/lib/dal/orgProofDal/OrgProofDal', () => ({
  __esModule: true,
  orgProofDal: { create: jest.fn() },
}));

jest.mock('@/lib/services/userContextService/userContextService', () => ({
  __esModule: true,
  UserContextService: {
    requireUser: jest.fn(),
    getUserActor: jest.fn(),
  },
}));

jest.mock('@/lib/services/imageService/ImageService', () => ({
  __esModule: true,
  default: {
    deleteByStoragePath: jest.fn(() => Promise.resolve()),
    getMetadataByStoragePath: jest.fn(),
  },
}));

const proof = (storagePath: string) => ({
  storagePath,
  contentType: 'application/pdf',
  sizeBytes: 12,
  originalName: 'proof.pdf',
});

function createValidInput(overrides: Partial<orgCreateSubmitInput> = {}): orgCreateSubmitInput {
  return {
    name: 'Community Group',
    description: 'A local community group',
    email: 'group@example.org',
    phone: '416-555-0100',
    website: 'https://example.org',
    socialProofType: 'other',
    socialProofDetails: 'Community newsletter',
    ...overrides,
  };
}

describe('submitOrgSignup', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (UserContextService.requireUser as jest.Mock).mockResolvedValue({
      user: { id: 'user-123', firebaseUid: 'uid-123' },
    });
    (UserContextService.getUserActor as jest.Mock).mockReturnValue({
      userId: 'user-123',
      firebaseUid: 'uid-123',
    });
    (ImageService.getMetadataByStoragePath as jest.Mock).mockImplementation(
      async (storagePath: string) => ({
        storagePath,
        contentType: 'application/pdf',
        sizeBytes: 12,
      })
    );
    (orgProfileDal.create as jest.Mock).mockResolvedValue({ id: 'org-1' });
  });

  it('deletes the uploaded proof when saving the org fails', async () => {
    (orgProfileDal.create as jest.Mock).mockRejectedValueOnce(new Error('db down'));
    const result = await submitOrgSignup(
      createValidInput({ socialProofFile: proof('org/proofs/uid-123/proof.pdf') })
    );

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toBe('UNKNOWN');
    expect(ImageService.deleteByStoragePath).toHaveBeenCalledWith('org/proofs/uid-123/proof.pdf');
  });

  it('succeeds when the input is valid', async () => {
    await expect(submitOrgSignup(createValidInput())).resolves.toEqual({
      ok: true,
      data: 'org-1',
    });
  });

  it("accepts proof metadata under the user's upload folder", async () => {
    const input = createValidInput({ socialProofFile: proof('org/proofs/uid-123/proof.pdf') });

    await expect(submitOrgSignup(input)).resolves.toEqual({ ok: true, data: 'org-1' });
    expect(ImageService.getMetadataByStoragePath).toHaveBeenCalledWith(
      'org/proofs/uid-123/proof.pdf'
    );
    expect(ImageService.deleteByStoragePath).not.toHaveBeenCalled();
  });

  it('does not look up metadata when no proof file is sent', async () => {
    await submitOrgSignup(createValidInput());
    expect(ImageService.getMetadataByStoragePath).not.toHaveBeenCalled();
  });

  it('asks for a re-upload when the proof object does not exist', async () => {
    (ImageService.getMetadataByStoragePath as jest.Mock).mockRejectedValueOnce(
      StorageErrors.NotFound()
    );
    const result = await submitOrgSignup(
      createValidInput({ socialProofFile: proof('org/proofs/uid-123/proof.pdf') })
    );

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.fieldErrors).toEqual({
        socialProofFile: ['Upload your proof file again'],
      });
    }
    expect(ImageService.deleteByStoragePath).not.toHaveBeenCalled();
  });

  it.each([
    ['a disallowed type', { contentType: 'text/html', sizeBytes: 12 }],
    ['an oversized file', { contentType: 'application/pdf', sizeBytes: 6 * 1024 * 1024 }],
    ['a missing size', { contentType: 'application/pdf' }],
  ])('rejects and deletes %s even if the client claims otherwise', async (_label, stored) => {
    (ImageService.getMetadataByStoragePath as jest.Mock).mockResolvedValueOnce({
      storagePath: 'org/proofs/uid-123/proof.pdf',
      ...stored,
    });
    const result = await submitOrgSignup(
      createValidInput({ socialProofFile: proof('org/proofs/uid-123/proof.pdf') })
    );

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.fieldErrors).toHaveProperty('socialProofFile');
    }
    expect(ImageService.deleteByStoragePath).toHaveBeenCalledWith('org/proofs/uid-123/proof.pdf');
  });

  it('returns a form-level error when verification fails for another reason', async () => {
    (ImageService.getMetadataByStoragePath as jest.Mock).mockRejectedValueOnce(
      StorageErrors.Timeout()
    );
    const result = await submitOrgSignup(
      createValidInput({ socialProofFile: proof('org/proofs/uid-123/proof.pdf') })
    );

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.code).toBe('PROOF_VERIFICATION_FAILED');
      expect(result.error.fieldErrors).toBeUndefined();
    }
    expect(ImageService.deleteByStoragePath).not.toHaveBeenCalled();
  });

  it("rejects proof metadata pointing at someone else's file without deleting it", async () => {
    const input = createValidInput({ socialProofFile: proof('org/proofs/other-uid/proof.pdf') });
    const result = await submitOrgSignup(input);

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.fieldErrors).toHaveProperty('socialProofFile');
    }
    expect(ImageService.deleteByStoragePath).not.toHaveBeenCalled();
  });

  it("deletes the user's uploaded proof when other fields are invalid", async () => {
    const input = createValidInput({
      name: '',
      socialProofFile: proof('org/proofs/uid-123/proof.pdf'),
    });
    const result = await submitOrgSignup(input);

    expect(result.ok).toBe(false);
    expect(ImageService.deleteByStoragePath).toHaveBeenCalledWith('org/proofs/uid-123/proof.pdf');
  });

  it('still returns field errors when proof cleanup fails', async () => {
    (ImageService.deleteByStoragePath as jest.Mock).mockImplementationOnce(() =>
      Promise.reject(new Error('timeout'))
    );
    const input = createValidInput({
      name: '',
      socialProofFile: proof('org/proofs/uid-123/proof.pdf'),
    });
    const result = await submitOrgSignup(input);

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.fieldErrors).toHaveProperty('name');
    }
  });

  it('returns field errors when the input is invalid', async () => {
    const result = await submitOrgSignup(createValidInput({ name: '', email: 'not-an-email' }));

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.code).toBe('INVALID_INPUT');
      expect(result.error.fieldErrors).toMatchObject({
        name: ['Organization name is required'],
        email: ['Invalid email address'],
      });
    }
  });
});
