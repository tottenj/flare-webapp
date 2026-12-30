import { getLocalTimeZone } from '@internationalized/date';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
// The server can't know the visitor's timezone, so the first render uses UTC everywhere.
const getServerTimeZone = () => 'UTC';

/** The timezone the browser is set to, such as "America/Toronto". */
export function useLocalTimeZone() {
  return useSyncExternalStore(subscribe, getLocalTimeZone, getServerTimeZone);
}
