import { useSyncExternalStore } from 'react';

const WIDE = '(min-width: 1080px)';

function subscribe(onChange: () => void) {
  const query = window.matchMedia?.(WIDE);
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
}

/** Assez de place pour deux zones de travail côte à côte. */
export const useIsWide = () => useSyncExternalStore(subscribe, () => window.matchMedia?.(WIDE).matches ?? false);
