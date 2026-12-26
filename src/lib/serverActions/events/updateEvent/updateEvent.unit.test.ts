import { UserContextService } from '@/lib/services/userContextService/userContextService';
import { authOrgFactory } from '../../../../../__tests__/factories/auth/authOrg.factory';
import { EventService } from '@/lib/services/eventService/eventService';
import { editEventInputFactory } from '../../../../../__tests__/factories/service/editEventInput.factory';
import editEvent from '@/lib/serverActions/events/updateEvent/updateEvent';
import { expect } from '@jest/globals';
import cleanupUploadedImageOnFailure from '@/lib/storage/cleanupUploadedImageOnFailure';
import { AppError } from '@/lib/errors/AppError';
import { expectFail } from '@/lib/test/expectFail';
import { updateTag } from 'next/cache';

jest.mock('@/lib/services/userContextService/userContextService', () => ({
  UserContextService: {
    requireOrg: jest.fn(),
  },
}));

jest.mock('@/lib/services/eventService/eventService', () => ({
  EventService: {
    editEvent: jest.fn(),
  },
}));

jest.mock('@/lib/storage/cleanupUploadedImageOnFailure', () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock('next/cache', () => ({
  updateTag: jest.fn(),
}));

describe('update event', () => {
  const orgId = 'org-1';
  const actor = authOrgFactory({ orgId, role: 'EDITOR' });

  beforeEach(() => {
    jest.clearAllMocks();
    (UserContextService.requireOrg as jest.Mock).mockResolvedValue({ actor });
  });

  it('updates the event as a member of the given organization', async () => {
    (EventService.editEvent as jest.Mock).mockResolvedValue(undefined);

    const event = editEventInputFactory();

    await expect(editEvent(orgId, 'id', event)).resolves.toEqual({ ok: true, data: undefined });
    expect(UserContextService.requireOrg).toHaveBeenCalledWith(orgId);
    expect(EventService.editEvent).toHaveBeenCalledWith(
      'id',
      actor,
      expect.objectContaining(event)
    );
    expect(cleanupUploadedImageOnFailure).not.toHaveBeenCalled();
    expect(updateTag).toHaveBeenCalledWith('public-events');
  });

  it('does nothing when the user is not a member of the organization', async () => {
    (UserContextService.requireOrg as jest.Mock).mockRejectedValueOnce(
      new Error('redirect:/dashboard')
    );

    await expect(editEvent('org-2', 'id', editEventInputFactory())).rejects.toThrow(
      'redirect:/dashboard'
    );

    expect(EventService.editEvent).not.toHaveBeenCalled();
    expect(cleanupUploadedImageOnFailure).not.toHaveBeenCalled();
    expect(updateTag).not.toHaveBeenCalled();
  });

  it('fails with invalid input and cleans up uploaded image', async () => {
    const invalidEvent = { ...editEventInputFactory(), eventName: '' };

    const result = await editEvent(orgId, 'id', invalidEvent);
    expect(result.ok).toBe(false);
    expect(EventService.editEvent).not.toHaveBeenCalled();
    expect(cleanupUploadedImageOnFailure).toHaveBeenCalledWith(invalidEvent, actor.firebaseUid);
    expect(updateTag).not.toHaveBeenCalled();
  });

  it('fails with service error and cleans up uploaded image', async () => {
    (EventService.editEvent as jest.Mock).mockRejectedValue(new Error('Service error'));

    const event = editEventInputFactory();

    const result = await editEvent(orgId, 'id', event);
    expect(result.ok).toBe(false);
    expect(cleanupUploadedImageOnFailure).toHaveBeenCalledWith(event, actor.firebaseUid);
    expect(updateTag).not.toHaveBeenCalled();
  });

  it('fails with AppError and cleans up uploaded image', async () => {
    (EventService.editEvent as jest.Mock).mockRejectedValue(
      new AppError({ code: 'APP_ERROR', clientMessage: 'App error' })
    );

    const event = editEventInputFactory();

    const result = await editEvent(orgId, 'id', event);
    expect(result.ok).toBe(false);
    const error = expectFail(result);
    expect(error.code).toBe('APP_ERROR');
    expect(error.message).toBe('App error');
    expect(cleanupUploadedImageOnFailure).toHaveBeenCalledWith(event, actor.firebaseUid);
    expect(updateTag).not.toHaveBeenCalled();
  });
});
