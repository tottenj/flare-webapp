import { tagDal } from '@/lib/dal/tagDal/TagDal';
import { logger } from '@/lib/logger';
import searchTags from './searchTags';

jest.mock('@/lib/dal/tagDal/TagDal', () => ({ tagDal: { search: jest.fn() } }));
jest.mock('@/lib/logger', () => ({ logger: { error: jest.fn() } }));

const search = tagDal.search as jest.Mock;

describe('searchTags', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('searches for the text the way tags are saved and returns their labels', async () => {
    search.mockResolvedValue([{ label: 'live dj' }, { label: 'live music' }]);

    await expect(searchTags('  LIVE ')).resolves.toEqual(['live dj', 'live music']);
    expect(search).toHaveBeenCalledWith('live', 10);
  });

  it.each([undefined, 5, 'a'.repeat(101)])('does not search for invalid text', async (text) => {
    await expect(searchTags(text as string)).resolves.toEqual([]);
    expect(search).not.toHaveBeenCalled();
  });

  it('returns no suggestions when the search fails', async () => {
    search.mockRejectedValue(new Error('database down'));

    await expect(searchTags('drag')).resolves.toEqual([]);
    expect(logger.error).toHaveBeenCalled();
  });
});
