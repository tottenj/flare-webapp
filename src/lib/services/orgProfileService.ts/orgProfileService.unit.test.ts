import { expect, it, describe, beforeEach } from '@jest/globals';
import { locationDal } from '@/lib/dal/locationDal/LocationDal';
import { orgProfileDal } from '@/lib/dal/orgProfileDal/OrgProfileDal';
import { orgProofDal } from '@/lib/dal/orgProofDal/OrgProofDal';
import { orgSocialDal } from '@/lib/dal/orgSocialDal/OrgSocialDal';
import { ProofPlatform } from '@/lib/domain/ProofPlatform';
import { RequiresStorageCleanupError } from '@/lib/errors/CleanupError';
import ImageService from '@/lib/services/imageService/ImageService';
import { OrgProfileService } from '@/lib/services/orgProfileService.ts/orgProfileService';
import type { orgCreateSubmitValues } from '@/features/org-signup/schemas/orgCreateSchema';

const TX = { tx: true };

jest.mock('../../../../prisma/prismaClient', () => ({
  prisma: { $transaction: jest.fn(async (fn: (tx: object) => unknown) => fn({ tx: true })) },
}));

jest.mock('@/lib/services/imageService/ImageService', () => ({
  __esModule: true,
  default: {
    deleteByStoragePath: jest.fn(() => Promise.resolve()),
    getMetadataByStoragePath: jest.fn(),
  },
}));

jest.mock('@/lib/dal/locationDal/LocationDal', () => ({
  __esModule: true,
  locationDal: { create: jest.fn() },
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

const actor = { userId: 'user-1', firebaseUid: 'uid-1' };
const proofPath = 'org/proofs/uid-1/proof.pdf';

function input(overrides: Partial<orgCreateSubmitValues> = {}): orgCreateSubmitValues {
  return {
    name: '  Flare Collective ',
    description: 'Queer community events',
    email: 'Hello@Flare.org',
    phone: '+14165550100',
    website: undefined,
    location: { placeId: 'place-1', address: '123 St', lat: 1, lng: 2 },
    socialProofType: 'instagram',
    socialProofDetails: '@flare',
    ...overrides,
  };
}

describe('OrgProfileService.create (unit)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (locationDal.create as jest.Mock).mockResolvedValue({ id: 'location-1' });
    (orgProfileDal.create as jest.Mock).mockResolvedValue({ id: 'org-1' });
    (ImageService.getMetadataByStoragePath as jest.Mock).mockResolvedValue({
      storagePath: proofPath,
      contentType: 'application/pdf',
      sizeBytes: 100,
    });
  });

  it('creates a draft org owned by the actor with its location and social proof', async () => {
    await expect(OrgProfileService.create(input(), actor)).resolves.toEqual({ id: 'org-1' });

    expect(locationDal.create).toHaveBeenCalledWith(input().location, TX);
    expect(orgProfileDal.create).toHaveBeenCalledWith(
      {
        orgName: 'Flare Collective',
        description: 'Queer community events',
        email: 'hello@flare.org',
        phone: '+14165550100',
        website: null,
        status: 'DRAFT',
        locationId: 'location-1',
        ownerUserId: 'user-1',
      },
      TX
    );
    expect(orgSocialDal.create).toHaveBeenCalledWith(
      'org-1',
      [{ platform: ProofPlatform.INSTAGRAM, handle: '@flare' }],
      TX
    );
    expect(orgProofDal.create).not.toHaveBeenCalled();
  });

  it('skips the location when none is given', async () => {
    await OrgProfileService.create(input({ location: undefined }), actor);

    expect(locationDal.create).not.toHaveBeenCalled();
    expect(orgProfileDal.create).toHaveBeenCalledWith(
      expect.objectContaining({ locationId: null }),
      TX
    );
  });

  it('stores the verified proof file with the selected platform', async () => {
    await OrgProfileService.create(
      input({
        socialProofType: 'other',
        socialProofFile: { storagePath: proofPath, originalName: ' proof.pdf ' },
      }),
      actor
    );

    expect(orgProofDal.create).toHaveBeenCalledWith(
      'org-1',
      {
        platform: ProofPlatform.OTHER,
        file: {
          storagePath: proofPath,
          contentType: 'application/pdf',
          sizeBytes: 100,
          originalName: 'proof.pdf',
        },
      },
      TX
    );
  });

  it('asks the caller to clean up the proof when the transaction fails', async () => {
    const dbError = new Error('db down');
    (orgProfileDal.create as jest.Mock).mockRejectedValueOnce(dbError);

    const err = await OrgProfileService.create(
      input({ socialProofFile: { storagePath: proofPath } }),
      actor
    ).catch((e) => e);

    expect(err).toBeInstanceOf(RequiresStorageCleanupError);
    expect(err).toMatchObject({ storagePath: proofPath, cause: dbError });
  });

  it('rethrows the original error when there is no proof to clean up', async () => {
    const dbError = new Error('db down');
    (orgProfileDal.create as jest.Mock).mockRejectedValueOnce(dbError);

    await expect(OrgProfileService.create(input(), actor)).rejects.toBe(dbError);
  });
});
