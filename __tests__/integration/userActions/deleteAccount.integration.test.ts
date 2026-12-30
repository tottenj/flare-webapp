import { createUserIntegration } from '../../factories/integration/user.factory';
import AuthGateway from '@/lib/auth/authGateway';
import deleteUserUseCase from '@/lib/useCase/deleteUserUseCase';
import ImageService from '@/lib/services/imageService/ImageService';
import { createOrgIntegration } from '../../factories/integration/org.factory';
import { createEventIntegration } from '../../factories/integration/event.factory';

const mockedDeleteUser = AuthGateway.deleteUser as jest.Mock;
const mockedDeleteManyByStoragePaths = jest
  .spyOn(ImageService, 'deleteManyByStoragePaths')
  .mockResolvedValue(undefined);

describe('deleteAccount (integration)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Successfully deletes account', async () => {
    const fakeUser = await createUserIntegration();
    mockedDeleteUser.mockResolvedValueOnce(undefined);
    await deleteUserUseCase({
      authenticatedUser: {
        userId: fakeUser.id,
        firebaseUid: fakeUser.firebaseUid,
      },
      firebaseUid: fakeUser.firebaseUid,
    });
    expect(mockedDeleteUser).toHaveBeenCalledWith(fakeUser.firebaseUid);
    const user = await prisma.user.findUnique({ where: { id: fakeUser.id } });
    expect(user).toBeNull();
  });

  it('Successfully deletes account and profile picture', async () => {
    const firebaseUid = crypto.randomUUID();
    const fakeUser = await createUserIntegration({
      firebaseUid,
      profilePic: {
        create: {
          imageAsset: {
            create: {
              storagePath: `users/${firebaseUid}/profile-pic/pic1.jpg`,
            },
          },
        },
      },
    });

    mockedDeleteUser.mockResolvedValueOnce(undefined);
    await deleteUserUseCase({
      authenticatedUser: {
        userId: fakeUser.id,
        firebaseUid: fakeUser.firebaseUid,
      },
      firebaseUid: fakeUser.firebaseUid,
    });
    expect(mockedDeleteUser).toHaveBeenCalledWith(fakeUser.firebaseUid);
    expect(mockedDeleteManyByStoragePaths).toHaveBeenCalledWith([
      `users/${firebaseUid}/profile-pic/pic1.jpg`,
    ]);
    const user = await prisma.user.findUnique({ where: { id: fakeUser.id } });
    expect(user).toBeNull();
    const imageAsset = await prisma.imageAsset.findFirst({
      where: { storagePath: `users/${fakeUser.firebaseUid}/profile-pic/pic1.jpg` },
    });
    expect(imageAsset).toBeNull();
  });

  it("Successfully deletes full org profile with proofs and events' images", async () => {
    const firebaseUid = crypto.randomUUID();
    const fakeOrg = await createOrgIntegration({
      user: {
        firebaseUid: firebaseUid,
        profilePic: {
          create: {
            imageAsset: {
              create: {
                storagePath: `users/${firebaseUid}/profile-pic/pic1.jpg`,
              },
            },
          },
        },
      },
      org: {
        profilePic: { create: { storagePath: `orgs/${firebaseUid}/profile-pic/pic1.jpg` } },
        proofs: {
          create: {
            platform: 'INSTAGRAM',
            imageAsset: {
              create: {
                storagePath: `orgs/${firebaseUid}/proofs/proof1.jpg`,
              },
            },
          },
        },
      },
    });
    const fakeEvent = await createEventIntegration({
      organizationId: fakeOrg.org.id,
      overrides: {
        image: {
          create: {
            storagePath: `events/${fakeOrg.org.id}/eventPic.jpg`,
          },
        },
      },
    });
    mockedDeleteUser.mockResolvedValueOnce(undefined);
    await deleteUserUseCase({
      authenticatedUser: {
        userId: fakeOrg.user.id,
        firebaseUid: fakeOrg.user.firebaseUid,
      },
      firebaseUid: fakeOrg.user.firebaseUid,
    });
    expect(mockedDeleteUser).toHaveBeenCalledWith(fakeOrg.user.firebaseUid);
    expect(mockedDeleteManyByStoragePaths).toHaveBeenCalledWith([
      `users/${firebaseUid}/profile-pic/pic1.jpg`,
      `orgs/${firebaseUid}/profile-pic/pic1.jpg`,
      `orgs/${firebaseUid}/proofs/proof1.jpg`,
      `events/${fakeOrg.org.id}/eventPic.jpg`,
    ]);
    const user = await prisma.user.findUnique({ where: { id: fakeOrg.user.id } });
    expect(user).toBeNull();

    const org = await prisma.organizationProfile.findUnique({ where: { id: fakeOrg.org.id } });
    expect(org).toBeNull();

    const event = await prisma.flareEvent.findUnique({ where: { id: fakeEvent.id } });
    expect(event).toBeNull();
    const imageAssets = await prisma.imageAsset.findMany({
      where: {
        storagePath: {
          in: [
            `users/${fakeOrg.user.firebaseUid}/profile-pic/pic1.jpg`,
            `orgs/${fakeOrg.user.firebaseUid}/profile-pic/pic1.jpg`,
            `orgs/${fakeOrg.user.firebaseUid}/proofs/proof1.jpg`,
            `events/${fakeOrg.org.id}/eventPic.jpg`,
          ],
        },
      },
    });
    expect(imageAssets).toHaveLength(0);
  });

  it('Deletes an org with no other owner, but not its other members', async () => {
    const { org, user: owner } = await createOrgIntegration();
    const admin = await createUserIntegration();
    const editor = await createUserIntegration();
    await prisma.organizationMember.createMany({
      data: [
        { organizationId: org.id, userId: admin.id, role: 'ADMIN' },
        { organizationId: org.id, userId: editor.id, role: 'EDITOR' },
      ],
    });

    await deleteUserUseCase({
      authenticatedUser: { userId: owner.id, firebaseUid: owner.firebaseUid },
      firebaseUid: owner.firebaseUid,
    });

    expect(await prisma.organizationProfile.findUnique({ where: { id: org.id } })).toBeNull();
    const users = await prisma.user.findMany({ select: { id: true } });
    expect(users.map((user) => user.id).sort()).toEqual([admin.id, editor.id].sort());
  });

  it.each(['OWNER', 'ADMIN', 'EDITOR'] as const)(
    'Keeps an org with another owner when a member with role %s deletes their account',
    async (role) => {
      const { org, user: otherOwner } = await createOrgIntegration();
      const event = await createEventIntegration({
        organizationId: org.id,
        overrides: { image: { create: { storagePath: `events/${org.id}/eventPic.jpg` } } },
      });
      const member = await createUserIntegration();
      await prisma.organizationMember.create({
        data: { organizationId: org.id, userId: member.id, role },
      });

      await deleteUserUseCase({
        authenticatedUser: { userId: member.id, firebaseUid: member.firebaseUid },
        firebaseUid: member.firebaseUid,
      });

      expect(await prisma.user.findUnique({ where: { id: member.id } })).toBeNull();
      const keptOrg = await prisma.organizationProfile.findUnique({
        where: { id: org.id },
        include: { members: true, events: { include: { image: true } } },
      });
      expect(keptOrg?.members.map((m) => m.userId)).toEqual([otherOwner.id]);
      expect(keptOrg?.events).toMatchObject([
        { id: event.id, image: { storagePath: `events/${org.id}/eventPic.jpg` } },
      ]);
      expect(mockedDeleteManyByStoragePaths).not.toHaveBeenCalled();
    }
  );

  it('Throws if UID does not match', async () => {
    const fakeUser = await createUserIntegration();

    await expect(
      deleteUserUseCase({
        authenticatedUser: {
          userId: fakeUser.id,
          firebaseUid: fakeUser.firebaseUid,
        },
        firebaseUid: 'different-uid',
      })
    ).rejects.toThrow();

    const user = await prisma.user.findUnique({ where: { id: fakeUser.id } });
    expect(user).not.toBeNull();
    expect(mockedDeleteUser).not.toHaveBeenCalled();
    expect(mockedDeleteManyByStoragePaths).not.toHaveBeenCalled();
  });

  it('Propagates Firebase deletion failure after DB deletion while keeping local deletion committed', async () => {
    const firebaseUid = crypto.randomUUID();
    const fakeUser = await createUserIntegration({
      firebaseUid,
      profilePic: {
        create: {
          imageAsset: {
            create: {
              storagePath: `users/${firebaseUid}/profile-pic/pic1.jpg`,
            },
          },
        },
      },
    });

    mockedDeleteUser.mockRejectedValueOnce(new Error('Failed to delete Firebase user: 500'));

    await expect(
      deleteUserUseCase({
        authenticatedUser: {
          userId: fakeUser.id,
          firebaseUid: fakeUser.firebaseUid,
        },
        firebaseUid: fakeUser.firebaseUid,
      })
    ).rejects.toThrow('Failed to delete Firebase user: 500');

    expect(mockedDeleteManyByStoragePaths).toHaveBeenCalledWith([
      `users/${firebaseUid}/profile-pic/pic1.jpg`,
    ]);

    const user = await prisma.user.findUnique({ where: { id: fakeUser.id } });
    expect(user).toBeNull();

    const imageAsset = await prisma.imageAsset.findFirst({
      where: {
        storagePath: `users/${firebaseUid}/profile-pic/pic1.jpg`,
      },
    });
    expect(imageAsset).toBeNull();
  });
});
