import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { toast } from '@heroui/react';
import type { ReactNode } from 'react';
import saveEvent from '@/lib/serverActions/userActions/saveEvent/saveEvent';
import SaveEventButton from './SaveEventButton';

jest.mock('@/lib/serverActions/userActions/saveEvent/saveEvent', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('@heroui/react', () => ({ toast: { danger: jest.fn() } }));
jest.mock('@/components/buttons/heroButton/HeroButton', () => ({
  __esModule: true,
  default: (props: { children: ReactNode; onPress: () => void; 'aria-label': string }) => (
    <button aria-label={props['aria-label']} onClick={props.onPress}>
      {props.children}
    </button>
  ),
}));

const mockedSaveEvent = jest.mocked(saveEvent);

describe('SaveEventButton', () => {
  beforeEach(() => jest.clearAllMocks());

  it('saves the event, then removes it', async () => {
    mockedSaveEvent.mockResolvedValue({ ok: true, data: undefined });
    render(<SaveEventButton eventId="event-1" isInitiallySaved={false} />);

    fireEvent.click(screen.getByRole('button', { name: 'Save event' }));
    fireEvent.click(await screen.findByRole('button', { name: /^Saved/ }));

    expect(await screen.findByRole('button', { name: 'Save event' })).toBeInTheDocument();
    expect(mockedSaveEvent.mock.calls).toEqual([
      [{ eventId: 'event-1', save: true }],
      [{ eventId: 'event-1', save: false }],
    ]);
  });

  it('stays unsaved and shows why when saving fails', async () => {
    mockedSaveEvent.mockResolvedValue({
      ok: false,
      error: { code: 'CANNOT_SAVE_OWN_EVENT', message: "You can't save your own event" },
    });
    render(<SaveEventButton eventId="event-1" isInitiallySaved={false} />);

    fireEvent.click(screen.getByRole('button', { name: 'Save event' }));

    await waitFor(() => expect(toast.danger).toHaveBeenCalledWith("You can't save your own event"));
    expect(screen.getByRole('button', { name: 'Save event' })).toBeInTheDocument();
  });
});
