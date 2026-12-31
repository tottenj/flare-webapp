import { renderHook } from '@testing-library/react';
import { StrictMode } from 'react';
import { useObjectUrl } from './useObjectUrl';

describe('useObjectUrl', () => {
  const live = new Set<string>();
  const original = { create: URL.createObjectURL, revoke: URL.revokeObjectURL };

  beforeEach(() => {
    let count = 0;
    live.clear();
    URL.createObjectURL = jest.fn(() => {
      const url = `blob:${++count}`;
      live.add(url);
      return url;
    });
    URL.revokeObjectURL = jest.fn((url: string) => {
      live.delete(url);
    });
  });

  afterAll(() => {
    URL.createObjectURL = original.create;
    URL.revokeObjectURL = original.revoke;
  });

  it('keeps only the current file’s URL, and none after unmounting', () => {
    const { result, rerender, unmount } = renderHook(({ file }) => useObjectUrl(file), {
      initialProps: { file: new Blob(['a']) as Blob | null },
      wrapper: StrictMode,
    });
    const first = result.current;
    expect([...live]).toEqual([first]);

    rerender({ file: new Blob(['b']) });
    expect(result.current).not.toBe(first);
    expect([...live]).toEqual([result.current]);

    rerender({ file: null });
    expect(result.current).toBeNull();
    expect(live.size).toBe(0);

    rerender({ file: new Blob(['c']) });
    unmount();
    expect(live.size).toBe(0);
  });
});
