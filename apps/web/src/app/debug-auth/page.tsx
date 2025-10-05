'use client';

/**
 * Debug Auth Page
 * Shows authentication state and cookies for debugging
 */

import { useAuthStore, getCookie } from '@fintech/shared';
import { useEffect, useState } from 'react';

export default function DebugAuthPage() {
  const auth = useAuthStore();
  const [cookies, setCookies] = useState<Record<string, string>>({});

  useEffect(() => {
    // Get all cookies
    if (typeof document !== 'undefined') {
      const allCookies: Record<string, string> = {};
      document.cookie.split(';').forEach((cookie) => {
        const [name, value] = cookie.split('=');
        if (name && value) {
          allCookies[name.trim()] = decodeURIComponent(value);
        }
      });
      setCookies(allCookies);
    }
  }, []);

  const clearAllCookies = () => {
    if (typeof document !== 'undefined') {
      document.cookie.split(';').forEach((c) => {
        document.cookie = c
          .replace(/^ +/, '')
          .replace(/=.*/, '=;expires=' + new Date().toUTCString() + ';path=/');
      });
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">🔍 Debug Authentication</h1>

        {/* Auth Store State */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Auth Store State:</h2>
          <div className="space-y-2 font-mono text-sm">
            <div>
              <strong>isAuthenticated:</strong>{' '}
              <span className={auth.isAuthenticated ? 'text-green-600' : 'text-red-600'}>
                {auth.isAuthenticated ? '✅ true' : '❌ false'}
              </span>
            </div>
            <div>
              <strong>isHydrated:</strong>{' '}
              <span className={auth.isHydrated ? 'text-green-600' : 'text-orange-600'}>
                {auth.isHydrated ? '✅ true' : '⏳ false'}
              </span>
            </div>
            <div>
              <strong>user:</strong>{' '}
              <pre className="bg-gray-100 p-2 mt-2 rounded overflow-auto">
                {JSON.stringify(auth.user, null, 2)}
              </pre>
            </div>
            <div>
              <strong>tokens:</strong>{' '}
              <pre className="bg-gray-100 p-2 mt-2 rounded overflow-auto">
                {JSON.stringify(auth.tokens, null, 2)}
              </pre>
            </div>
          </div>
        </div>

        {/* Cookies */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Cookies:</h2>
          {Object.keys(cookies).length > 0 ? (
            <div className="space-y-2 font-mono text-sm">
              {Object.entries(cookies).map(([name, value]) => (
                <div key={name} className="border-b pb-2">
                  <strong>{name}:</strong>
                  <div className="text-xs bg-gray-100 p-2 mt-1 rounded overflow-auto break-all">
                    {value.length > 100 ? value.substring(0, 100) + '...' : value}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No cookies found</p>
          )}
        </div>

        {/* Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Actions:</h2>
          <div className="space-y-3">
            <button
              onClick={clearAllCookies}
              className="w-full bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              🗑️ Clear All Cookies & Reload
            </button>
            <a
              href="/logout"
              className="block w-full bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 text-center"
            >
              🚪 Go to Logout Page
            </a>
            <a
              href="/login"
              className="block w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-center"
            >
              🔐 Go to Login Page
            </a>
            <a
              href="/dashboard"
              className="block w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-center"
            >
              📊 Go to Dashboard
            </a>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mt-6">
          <h3 className="font-semibold mb-2">📝 Instructions:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Check if cookies exist and auth state is correct</li>
            <li>If stuck, click "Clear All Cookies"</li>
            <li>Then go to Login page</li>
            <li>Login with: demo@fintech.app / password123</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
