import { useEffect } from 'react';

const SUFFIX = 'TekAI';

/** Keeps browser tabs and history readable on every route. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SUFFIX}` : SUFFIX;
  }, [title]);
}
