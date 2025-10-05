/**
 * Cookie Utilities for SSR-compatible storage
 * Works in both client and server environments
 */

export interface CookieOptions {
  expires?: Date | number; // Date object or days from now
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'strict' | 'lax' | 'none';
}

/**
 * Set a cookie (client-side only)
 */
export const setCookie = (name: string, value: string, options: CookieOptions = {}): void => {
  if (typeof window === 'undefined') {
    console.warn('setCookie called on server side');
    return;
  }

  const defaultOptions: CookieOptions = {
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires: 7, // 7 days by default
  };

  const opts = { ...defaultOptions, ...options };

  let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (opts.expires) {
    const expiresDate =
      typeof opts.expires === 'number'
        ? new Date(Date.now() + opts.expires * 24 * 60 * 60 * 1000)
        : opts.expires;
    cookieString += `; expires=${expiresDate.toUTCString()}`;
  }

  if (opts.path) {
    cookieString += `; path=${opts.path}`;
  }

  if (opts.domain) {
    cookieString += `; domain=${opts.domain}`;
  }

  if (opts.secure) {
    cookieString += '; secure';
  }

  if (opts.sameSite) {
    cookieString += `; samesite=${opts.sameSite}`;
  }

  document.cookie = cookieString;
};

/**
 * Get a cookie value (client-side only)
 */
export const getCookie = (name: string): string | null => {
  if (typeof window === 'undefined') {
    return null;
  }

  const nameEQ = `${encodeURIComponent(name)}=`;
  const cookies = document.cookie.split(';');

  for (let i = 0; i < cookies.length; i++) {
    let cookie = cookies[i];
    while (cookie.charAt(0) === ' ') {
      cookie = cookie.substring(1);
    }
    if (cookie.indexOf(nameEQ) === 0) {
      return decodeURIComponent(cookie.substring(nameEQ.length));
    }
  }

  return null;
};

/**
 * Remove a cookie (client-side only)
 */
export const removeCookie = (name: string, options: CookieOptions = {}): void => {
  setCookie(name, '', {
    ...options,
    expires: new Date(0),
  });
};

/**
 * Check if cookies are available
 */
export const areCookiesAvailable = (): boolean => {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const testKey = '__cookie_test__';
    setCookie(testKey, 'test');
    const result = getCookie(testKey) === 'test';
    removeCookie(testKey);
    return result;
  } catch {
    return false;
  }
};

/**
 * Get all cookies as an object
 */
export const getAllCookies = (): Record<string, string> => {
  if (typeof window === 'undefined') {
    return {};
  }

  const cookies: Record<string, string> = {};
  const cookieStrings = document.cookie.split(';');

  for (const cookie of cookieStrings) {
    const [name, value] = cookie.split('=').map((c) => c.trim());
    if (name) {
      cookies[decodeURIComponent(name)] = decodeURIComponent(value || '');
    }
  }

  return cookies;
};
