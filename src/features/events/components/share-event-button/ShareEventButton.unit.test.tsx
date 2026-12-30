import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { toast } from '@heroui/react';
import ShareEventButton from './ShareEventButton';

jest.mock('@heroui/react', () => ({ toast: { success: jest.fn(), danger: jest.fn() } }));
jest.mock('@/components/buttons/heroButton/HeroButton', () => ({
  __esModule: true,
  default: (props: { onPress: () => void; 'aria-label': string }) => (
    <button aria-label={props['aria-label']} onClick={props.onPress} />
  ),
}));

const share = jest.fn();
const writeText = jest.fn();

function pressShare(browser: { share?: typeof share }) {
  Object.assign(navigator, { share: browser.share, clipboard: { writeText } });
  render(<ShareEventButton title="Queer Dance Party" />);
  fireEvent.click(screen.getByRole('button', { name: 'Share event' }));
}

describe('ShareEventButton', () => {
  beforeEach(() => jest.resetAllMocks());

  it("opens the device's share menu", async () => {
    pressShare({ share });

    await waitFor(() =>
      expect(share).toHaveBeenCalledWith({ title: 'Queer Dance Party', url: window.location.href })
    );
    expect(writeText).not.toHaveBeenCalled();
  });

  it('copies the link when there is no share menu', async () => {
    pressShare({});

    await waitFor(() => expect(toast.success).toHaveBeenCalledWith('Link copied'));
    expect(writeText).toHaveBeenCalledWith(window.location.href);
  });

  it('stays quiet when the share menu is closed', async () => {
    share.mockRejectedValue(new DOMException('Closed', 'AbortError'));
    pressShare({ share });

    await waitFor(() => expect(share).toHaveBeenCalled());
    expect(toast.danger).not.toHaveBeenCalled();
  });

  it('says so when sharing fails', async () => {
    writeText.mockRejectedValue(new Error('Blocked'));
    pressShare({});

    await waitFor(() => expect(toast.danger).toHaveBeenCalled());
  });
});
