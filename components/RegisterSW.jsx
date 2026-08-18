'use client';

import { useEffect } from 'react';

// Registers the service worker so the site can be installed and
// opens instantly on repeat visits. Runs client-side only.
export default function RegisterSW() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // silently ignore — installability still works without it,
        // it just loses the offline-shell caching benefit
      });
    }
  }, []);

  return null;
}
