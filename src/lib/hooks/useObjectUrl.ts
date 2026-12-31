import { useMemo, useSyncExternalStore } from 'react';

/** A URL for showing a file that hasn't been uploaded. It is released when the file changes. */
export function useObjectUrl(file: Blob | null | undefined): string | null {
  const store = useMemo(() => createObjectUrlStore(file), [file]);
  return useSyncExternalStore(store.subscribe, store.getUrl, () => null);
}

// Creating the URL on subscribe pairs each one with a release, even when React mounts twice.
function createObjectUrlStore(file: Blob | null | undefined) {
  let url: string | null = null;

  return {
    getUrl: () => url,
    subscribe: (onChange: () => void) => {
      if (!file) return () => {};
      const created = URL.createObjectURL(file);
      url = created;
      onChange();
      return () => {
        URL.revokeObjectURL(created);
        if (url === created) url = null;
      };
    },
  };
}
