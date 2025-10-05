'use client';

/**
 * Session Provider
 * Restores user session from cookies on app initialization
 * Runs once when the app loads to check authentication state
 */

import { useEffect, useState } from 'react';
import { useAuthStore } from '@fintech/shared';

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const { restoreSession, isHydrated, setHydrated } = useAuthStore();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Restore session from cookies once on mount
    if (!isHydrated) {
      restoreSession();
      setHydrated(true);
    }
    setIsInitialized(true);
  }, [isHydrated, restoreSession, setHydrated]);

  // Show nothing until session is restored
  // This prevents flash of unauthenticated content
  if (!isInitialized) {
    return null;
  }

  return <>{children}</>;
}
