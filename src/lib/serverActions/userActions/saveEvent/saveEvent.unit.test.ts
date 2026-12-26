import saveEvent from '@/lib/serverActions/userActions/saveEvent/saveEvent';
import { EventErrors } from '@/lib/errors/eventErrors/EventErrors';
import { EventService } from '@/lib/services/eventService/eventService';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import { expectFail } from '@/lib/test/expectFail';
import { expect } from '@jest/globals';

jest.mock('@/lib/services/userContextService/userContextService', () => ({
  __esModule: true,
  UserContextService: {
    requireUser: jest.fn(),
  },
}));

jest.mock('@/lib/services/eventService/eventService', () => ({
  __esModule: true,
  EventService: {
    saveEvent: jest.fn(),
  },
}));

describe('saveEvent', () => {
  const input = {
    eventId: 'event-1',
    save: true,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (UserContextService.requireUser as jest.Mock).mockResolvedValue({
      actor: { userId: 'user-1', firebaseUid: 'firebase-uid-1' },
      organizationMemberships: [
        { role: 'OWNER', organization: { id: 'org-1' } },
        { role: 'EDITOR', organization: { id: 'org-2' } },
      ],
    });
  });

  it('saves the event with every organization the user belongs to', async () => {
    (EventService.saveEvent as jest.Mock).mockResolvedValue(undefined);

    const result = await saveEvent(input);

    expect(EventService.saveEvent).toHaveBeenCalledWith(
      input.eventId,
      { userId: 'user-1', orgIds: ['org-1', 'org-2'] },
      input.save
    );
    expect(result).toEqual({ ok: true, data: undefined });
  });

  it('returns INVALID_INPUT when request payload is invalid', async () => {
    const result = await saveEvent({
      eventId: 'event-1',
      save: 'yes' as unknown as boolean,
    });

    const failed = expectFail(result);
    expect(failed.code).toBe('INVALID_INPUT');
    expect(UserContextService.requireUser).not.toHaveBeenCalled();
    expect(EventService.saveEvent).not.toHaveBeenCalled();
  });

  it('does nothing when signed out', async () => {
    (UserContextService.requireUser as jest.Mock).mockRejectedValueOnce(
      new Error('redirect:/signin')
    );

    await expect(saveEvent(input)).rejects.toThrow('redirect:/signin');
    expect(EventService.saveEvent).not.toHaveBeenCalled();
  });

  it('returns AppError from EventService when save fails with known error', async () => {
    (EventService.saveEvent as jest.Mock).mockRejectedValue(EventErrors.CannotSaveOwnEvent());

    const failed = expectFail(await saveEvent(input));
    expect(failed.code).toBe('CANNOT_SAVE_OWN_EVENT');
  });

  it('returns UNKNOWN when save fails with unexpected error', async () => {
    (EventService.saveEvent as jest.Mock).mockRejectedValue(new Error('oops'));

    const failed = expectFail(await saveEvent(input));
    expect(failed.code).toBe('UNKNOWN');
  });
});
