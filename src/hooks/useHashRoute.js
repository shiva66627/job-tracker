import { useEffect, useState } from 'react';
import { DEFAULT_VIEW, VIEW_IDS } from '../constants/navigation.js';

function getViewFromHash() {
  const view = window.location.hash.replace(/^#\/?/, '');
  return VIEW_IDS.includes(view) ? view : DEFAULT_VIEW;
}

/** Minimal hash-based routing (#/dashboard, #/applications) so the current page survives a refresh. */
export function useHashRoute() {
  const [view, setView] = useState(getViewFromHash);

  useEffect(() => {
    const handleHashChange = () => setView(getViewFromHash());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return view;
}
