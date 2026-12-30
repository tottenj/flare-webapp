import { imageAssetDal } from '@/lib/dal/imageAssetDal/ImageAssetDal';
import { createImageIntegration } from '../../factories/integration/image.factory';
import { createOrgIntegration } from '../../factories/integration/org.factory';

describe('ImageAssetDal.findOrphans (integration)', () => {
  it('returns unused images but not organization profile pictures', async () => {
    const orphan = await createImageIntegration({ storagePath: 'orphan.jpg' });
    const { org } = await createOrgIntegration({
      org: { profilePic: { create: { storagePath: 'org-pic.jpg' } } },
    });

    const orphanIds = (await imageAssetDal.findOrphans()).map((image) => image.id);

    expect(org.profilePicId).not.toBeNull();
    expect(orphanIds).toContain(orphan.id);
    expect(orphanIds).not.toContain(org.profilePicId);
  });
});
