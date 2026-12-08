// Tiny stale-while-revalidate cache for a single-page app: show the last known
// data at once, fetch fresh data in the background, and drop entries by prefix
// after a change (e.g. invalidate('bookings:') after saving a booking).

const store = new Map();

/**
 * @param {string} key                 cache key, e.g. 'bookings:list:2026-12'
 * @param {() => Promise<any>} fetcher loads fresh data
 * @param {(data: any) => void} onData called with cached data (if any) and again with fresh data
 */
export async function swr(key, fetcher, onData) {
  if (store.has(key)) onData(store.get(key));
  const fresh = await fetcher();
  store.set(key, fresh);
  onData(fresh);
  return fresh;
}

export function invalidate(prefix) {
  for (const key of [...store.keys()]) if (key.startsWith(prefix)) store.delete(key);
}
