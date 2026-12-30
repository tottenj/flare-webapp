import { act, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { logger } from '@/lib/logger';
import ImageService from '@/lib/services/imageService/ImageService';
import ImageAvatar from './ImageAvatar';

jest.mock('@/lib/services/imageService/ImageService', () => ({
  __esModule: true,
  default: { getDownloadUrl: jest.fn() },
}));

jest.mock('@/lib/logger', () => ({ logger: { error: jest.fn() } }));

// The real avatar waits for the browser to load the image, which jsdom never does.
jest.mock('@/components/ui/HeroAvatar/HeroAvatar', () => ({
  __esModule: true,
  default: Object.assign(({ children }: { children: ReactNode }) => <div>{children}</div>, {
    Image: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
    Fallback: ({ children }: { children: ReactNode }) => <span>{children}</span>,
  }),
}));

const getDownloadUrl = ImageService.getDownloadUrl as jest.Mock;

// React only finishes rendering async components in a test inside act.
async function renderWithPath() {
  // eslint-disable-next-line testing-library/no-unnecessary-act
  await act(async () => {
    render(<ImageAvatar path="orgs/pic.jpg" fallback="T" alt="Together Toronto" />);
  });
}

describe('ImageAvatar', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // React warns about async components outside a server, but still renders them.
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('looks up the path and shows the picture', async () => {
    getDownloadUrl.mockResolvedValue('https://example.com/org.jpg');
    await renderWithPath();

    expect(screen.getByRole('img', { name: 'Together Toronto' })).toHaveAttribute(
      'src',
      'https://example.com/org.jpg'
    );
    expect(getDownloadUrl).toHaveBeenCalledWith('orgs/pic.jpg');
  });

  it('shows the fallback without a lookup when there is no path', () => {
    render(<ImageAvatar path={null} fallback="T" />);

    expect(screen.getByText('T')).toBeInTheDocument();
    expect(getDownloadUrl).not.toHaveBeenCalled();
  });

  it('shows the fallback when the lookup fails', async () => {
    getDownloadUrl.mockRejectedValue(new Error('Storage is down'));
    await renderWithPath();

    expect(logger.error).toHaveBeenCalled();
    expect(screen.getByText('T')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
