'use client';

/**
 * Protected Route Component with SSR-compatible hydration
 * Optimized to prevent infinite loops and properly handle redirects
 * Based on Next.js authentication best practices
 * Reference: https://nextjs.org/docs/app/guides/authentication
 */

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@fintech/shared';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isHydrated } = useAuthStore();
  const [hasRedirected, setHasRedirected] = useState(false);

  // Redirect to login if not authenticated (only once)
  useEffect(() => {
    if (isHydrated && !isAuthenticated && !hasRedirected) {
      setHasRedirected(true);
      // Use replace to avoid adding to history
      router.replace(`/login?from=${pathname}`);
    }
  }, [isHydrated, isAuthenticated, hasRedirected, pathname, router]);

  // Wait for hydration to complete
  if (!isHydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If authenticated, show the protected content
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // Show nothing while redirecting (middleware will handle this)
  return null;
}
